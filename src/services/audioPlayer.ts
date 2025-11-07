import TrackPlayer, { Track, State, Event } from "react-native-track-player"

import { POI } from "@/models/types"
import { setupTrackPlayer } from "@/services/trackPlayer"
import { useUserProgressStore } from "@/stores/useUserProgressStore"

// Constants
const PROGRESS_SAVE_INTERVAL_SEC = 5
const RESTART_THRESHOLD_SEC = 3
const VISITED_THRESHOLD = 0.9

/**
 * Audio Player Service
 * High-level wrapper around TrackPlayer with app-specific logic
 */
export class AudioPlayerService {
  private static lastSavedPositions = new Map<string, number>()

  /**
   * Convert POI to TrackPlayer Track format
   */
  static poiToTrack(poi: POI, tourTitle: string): Track {
    return {
      id: poi.id,
      url: poi.audioUrl,
      title: poi.title,
      artist: tourTitle,
      artwork: poi.imageUrl,
      duration: poi.durationSec,
    }
  }

  /**
   * Load and play a tour from a specific POI
   */
  static async playTour(tourId: string, tourTitle: string, pois: POI[], startPoiId?: string) {
    try {
      await setupTrackPlayer()

      const tracks = pois.map((poi) => this.poiToTrack(poi, tourTitle))
      const startIndex = startPoiId ? pois.findIndex((poi) => poi.id === startPoiId) : 0

      if (startIndex === -1) {
        throw new Error(`Start POI ${startPoiId} not found in tour`)
      }

      await TrackPlayer.reset()
      await TrackPlayer.add(tracks)

      if (startIndex > 0) {
        await TrackPlayer.skip(startIndex)
      }

      // Restore playback position if exists
      const progressStore = useUserProgressStore.getState()
      const tourProgress = progressStore.getTourProgress(tourId)
      const startPoi = pois[startIndex]
      const lastPosition = tourProgress?.lastPositionSecByPoi?.[startPoi.id]

      if (lastPosition && lastPosition > 0) {
        await TrackPlayer.seekTo(lastPosition)
      }

      await TrackPlayer.play()
    } catch (error) {
      console.error("Failed to play tour:", error)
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
      const currentTourId = String(activeTrack.artist) // tourId is stored in artist field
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

    TrackPlayer.addEventListener(Event.PlaybackQueueEnded, async (event) => {
      const { settings } = useUserProgressStore.getState()
      if (settings.autoAdvanceToNext && event.position > 0) {
        this.skipToNext()
      }
    })
  }
}

// Export singleton instance
export const audioPlayer = AudioPlayerService
