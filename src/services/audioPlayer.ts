import TrackPlayer, { Track, State, Event } from "react-native-track-player"

import { supabase } from "@/services/supabase/client"
import type { POIWithTranslation } from "@/services/supabase/queries"
import { setupTrackPlayer } from "@/services/trackPlayer"
import { useUserProgressStore } from "@/stores/useUserProgressStore"

type POI = POIWithTranslation

// Extended track type with custom metadata
export type ExtendedTrack = Track & {
  tourId: string
  viewingHint?: string
  latitude?: number
  longitude?: number
}

// Constants
const PROGRESS_SAVE_INTERVAL_SEC = 5
const RESTART_THRESHOLD_SEC = 3
const VISITED_THRESHOLD = 0.9
const SIGNED_URL_EXPIRY_SEC = 3600 // 1 hour

/**
 * Audio Player Service
 * High-level wrapper around TrackPlayer with app-specific logic
 */
export class AudioPlayerService {
  private static lastSavedPositions = new Map<string, number>()

  /**
   * Generate signed URL for POI audio file
   * @param audioPath - Storage path like "{tourId}/{poiId}/audio.mp3"
   * @returns Signed URL or null if error
   */
  static async getAudioSignedUrl(audioPath: string | null): Promise<string | null> {
    if (!audioPath) {
      return null
    }

    console.log("audioPath", audioPath)

    try {
      const { data, error } = await supabase.storage
        .from("tour-audio")
        .createSignedUrl(audioPath, SIGNED_URL_EXPIRY_SEC)

      if (error) {
        console.error("Error generating signed URL:", error)
        return null
      }

      return data.signedUrl
    } catch (error) {
      console.error("Failed to generate signed URL:", error)
      return null
    }
  }

  /**
   * Convert POI to TrackPlayer Track format with signed URL
   */
  static async poiToTrack(poi: POI, tourId: string, tourTitle: string): Promise<Track | null> {
    // Generate signed URL for audio
    const audioUrl = await this.getAudioSignedUrl(poi.audio_path)

    if (!audioUrl) {
      console.warn(`No audio URL for POI ${poi.id}`)
      return null
    }

    return {
      id: poi.id || "",
      url: audioUrl,
      title: poi.title || "",
      artist: tourTitle,
      album: tourTitle, // Store tour name in album field for display
      artwork: poi.image_url || undefined,
      // Store tour ID and location data in custom metadata fields
      tourId: tourId,
      viewingHint: poi.viewing_hint || undefined,
      latitude: poi.latitude || undefined,
      longitude: poi.longitude || undefined,
    } as ExtendedTrack
  }

  /**
   * Load a tour from a specific POI (starts paused at 0:00 or saved position)
   */
  static async playTour(tourId: string, tourTitle: string, pois: POI[], startPoiId?: string) {
    try {
      await setupTrackPlayer()

      // Generate signed URLs for all POIs in parallel
      const trackPromises = pois.map((poi) => this.poiToTrack(poi, tourId, tourTitle))
      const tracksWithNulls = await Promise.all(trackPromises)

      // Filter out POIs without audio
      const tracks = tracksWithNulls.filter((track): track is ExtendedTrack => track !== null)

      if (tracks.length === 0) {
        throw new Error("No audio tracks available for this tour")
      }

      const startIndex = startPoiId ? pois.findIndex((poi) => poi.id === startPoiId) : 0

      if (startIndex === -1) {
        throw new Error(`Start POI ${startPoiId} not found in tour`)
      }

      await TrackPlayer.reset()
      await TrackPlayer.add(tracks)

      if (startIndex > 0 && startIndex < tracks.length) {
        await TrackPlayer.skip(startIndex)
      }

      // Restore playback position if exists (but don't auto-play - user must press play)
      const progressStore = useUserProgressStore.getState()
      const tourProgress = progressStore.getTourProgress(tourId)
      const startPoi = pois[startIndex]
      const lastPosition = tourProgress?.lastPositionSecByPoi?.[startPoi.id || ""]

      if (lastPosition && lastPosition > 0) {
        await TrackPlayer.seekTo(lastPosition)
      } else {
        // Ensure we're at the start if no saved position
        await TrackPlayer.seekTo(0)
      }

      // Don't auto-play - user must press play button to start
    } catch (error) {
      console.error("Failed to load tour:", error)
      throw error
    }
  }

  /**
   * Play/pause toggle
   */
  static async togglePlayback() {
    const state = await TrackPlayer.getState()
    if (state === State.Playing) {
      await TrackPlayer.pause()
    } else {
      await TrackPlayer.play()
    }
  }

  /**
   * Play
   */
  static async play() {
    await TrackPlayer.play()
  }

  /**
   * Pause
   */
  static async pause() {
    await TrackPlayer.pause()
  }

  /**
   * Skip to next track
   */
  static async skipToNext() {
    try {
      await TrackPlayer.skipToNext()
      const { settings } = useUserProgressStore.getState()
      if (settings.autoAdvanceToNext) {
        await TrackPlayer.play()
      }
    } catch {
      console.log("No next track")
    }
  }

  /**
   * Skip to previous track
   * If more than RESTART_THRESHOLD_SEC seconds into track, restarts current track
   */
  static async skipToPrevious() {
    try {
      const position = await TrackPlayer.getPosition()
      if (position > RESTART_THRESHOLD_SEC) {
        await TrackPlayer.seekTo(0)
      } else {
        await TrackPlayer.skipToPrevious()
      }
    } catch {
      console.log("No previous track")
    }
  }

  /**
   * Seek to position
   */
  static async seekTo(positionSec: number) {
    await TrackPlayer.seekTo(positionSec)
  }

  /**
   * Skip to queue index
   */
  static async skipToQueueIndex(index: number) {
    try {
      await TrackPlayer.skip(index)
      await TrackPlayer.play()
    } catch (error) {
      console.error("Failed to skip to index:", error)
    }
  }

  /**
   * Stop playback and clear queue
   */
  static async stop() {
    await TrackPlayer.stop()
    await TrackPlayer.reset()
  }

  /**
   * Get current playback state
   */
  static async getState() {
    return await TrackPlayer.getState()
  }

  /**
   * Get current position
   */
  static async getPosition() {
    return await TrackPlayer.getPosition()
  }

  /**
   * Get current duration
   */
  static async getDuration() {
    return await TrackPlayer.getDuration()
  }

  /**
   * Handle progress updates - saves position and marks POIs as visited
   */
  private static handleProgressUpdate(event: { position: number; duration: number }) {
    const progressStore = useUserProgressStore.getState()

    TrackPlayer.getActiveTrack().then((activeTrack) => {
      if (!activeTrack?.id || !activeTrack.artist) {
        return
      }

      const currentPoiId = String(activeTrack.id)
      // Get tour ID from track metadata (stored in custom tourId field)
      const currentTourId =
        (activeTrack as Track & { tourId?: string }).tourId || String(activeTrack.artist)
      const poiKey = `${currentTourId}:${currentPoiId}`
      const lastSaved = this.lastSavedPositions.get(poiKey) ?? 0

      // Save position every PROGRESS_SAVE_INTERVAL_SEC seconds
      const shouldSave = Math.floor(event.position) - lastSaved >= PROGRESS_SAVE_INTERVAL_SEC
      if (shouldSave) {
        progressStore.setLastPlayedPoi(currentTourId, currentPoiId, event.position)
        this.lastSavedPositions.set(poiKey, Math.floor(event.position))
      }

      // Auto-mark as visited when VISITED_THRESHOLD complete
      if (event.duration > 0 && event.position / event.duration >= VISITED_THRESHOLD) {
        if (!progressStore.isPoiVisited(currentTourId, currentPoiId)) {
          progressStore.markPoiVisited(currentTourId, currentPoiId, true)
        }
      }
    })
  }

  /**
   * Setup event listeners for business logic
   * Call this once in the app root
   * Note: Playback state (isPlaying, position, duration) is now handled by TrackPlayer hooks
   */
  static setupEventListeners() {
    TrackPlayer.addEventListener(Event.PlaybackProgressUpdated, (event) => {
      this.handleProgressUpdate(event)
    })
  }
}

// Export singleton instance
export const audioPlayer = AudioPlayerService
