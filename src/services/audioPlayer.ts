import TrackPlayer, { Track, State, Event } from "react-native-track-player"

import { POI } from "@/models/types"
import { setupTrackPlayer } from "@/services/trackPlayer"
import { useUserProgressStore } from "@/stores/useUserProgressStore"

/**
 * Audio Player Service
 * High-level wrapper around TrackPlayer with app-specific logic
 */
export class AudioPlayerService {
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
      // Ensure TrackPlayer is initialized
      await setupTrackPlayer()

      // Convert POIs to tracks
      const tracks = pois.map((poi) => this.poiToTrack(poi, tourTitle))

      // Find start index
      const startIndex = startPoiId ? pois.findIndex((poi) => poi.id === startPoiId) : 0

      // Reset and load queue
      await TrackPlayer.reset()
      await TrackPlayer.add(tracks)

      // Skip to start position if not first track
      if (startIndex > 0) {
        await TrackPlayer.skip(startIndex)
      }

      // No store updates needed - TrackPlayer hooks handle everything

      // Restore playback position if exists
      const progressStore = useUserProgressStore.getState()
      const tourProgress = progressStore.getTourProgress(tourId)
      const lastPosition = tourProgress?.lastPositionSecByPoi?.[pois[startIndex].id]

      if (lastPosition && lastPosition > 0) {
        await TrackPlayer.seekTo(lastPosition)
      }

      // Start playback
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

      // Auto-play next track
      const settings = useUserProgressStore.getState().settings
      if (settings.autoAdvanceToNext) {
        await TrackPlayer.play()
      }
    } catch {
      console.log("No next track")
    }
  }

  /**
   * Skip to previous track
   */
  static async skipToPrevious() {
    try {
      const position = await TrackPlayer.getPosition()

      // If more than 3 seconds into track, restart current track
      if (position > 3) {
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
    } catch (_error) {
      console.error("Failed to skip to index:", _error)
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
   * Setup event listeners for business logic
   * Call this once in the app root
   * Note: Playback state (isPlaying, position, duration) is now handled by TrackPlayer hooks
   */
  static setupEventListeners() {
    // Track changed - TrackPlayer manages queue internally, no need to sync

    // Progress update - business logic only (saving progress, marking visited)
    TrackPlayer.addEventListener(Event.PlaybackProgressUpdated, async (event) => {
      const activeTrack = await TrackPlayer.getActiveTrack()

      if (!activeTrack) {
        return
      }

      const currentPoiId = activeTrack.id as string
      const currentTourId = (activeTrack.artist || "") as string // tourId is stored in artist field

      if (!currentTourId) {
        return
      }

      // Save position to progress store every 5 seconds
      if (Math.floor(event.position) % 5 === 0) {
        const progressStore = useUserProgressStore.getState()
        progressStore.setLastPlayedPoi(currentTourId, currentPoiId, event.position)
      }

      // Auto-mark as visited when 90% complete
      if (event.duration > 0 && event.position / event.duration >= 0.9) {
        const progressStore = useUserProgressStore.getState()
        if (!progressStore.isPoiVisited(currentTourId, currentPoiId)) {
          progressStore.markPoiVisited(currentTourId, currentPoiId, true)
        }
      }
    })

    // Track ended - auto advance to next
    TrackPlayer.addEventListener(Event.PlaybackQueueEnded, async (event) => {
      const settings = useUserProgressStore.getState().settings
      if (settings.autoAdvanceToNext && event.position > 0) {
        AudioPlayerService.skipToNext()
      }
    })
  }
}

// Export singleton instance
export const audioPlayer = AudioPlayerService
