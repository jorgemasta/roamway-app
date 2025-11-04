import TrackPlayer, { Track, State, Event } from "react-native-track-player"

import { POI, PlaybackSpeed } from "@/models/types"
import { setupTrackPlayer } from "@/services/trackPlayer"
import { useAudioStore } from "@/stores/useAudioStore"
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

      // Update store
      const audioStore = useAudioStore.getState()
      audioStore.setQueue(
        pois.map((poi) => poi.id),
        startIndex,
      )
      audioStore.setCurrentPoi(pois[startIndex].id, tourId)
      audioStore.showMiniPlayer()

      // Restore playback position if exists
      const progressStore = useUserProgressStore.getState()
      const tourProgress = progressStore.getTourProgress(tourId)
      const lastPosition = tourProgress?.lastPositionSecByPoi?.[pois[startIndex].id]

      if (lastPosition && lastPosition > 0) {
        await TrackPlayer.seekTo(lastPosition)
        audioStore.setPosition(lastPosition)
      }

      // Start playback
      await TrackPlayer.play()
      audioStore.setPlaying(true)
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
    const audioStore = useAudioStore.getState()

    if (state === State.Playing) {
      await TrackPlayer.pause()
      audioStore.setPlaying(false)
    } else {
      await TrackPlayer.play()
      audioStore.setPlaying(true)
    }
  }

  /**
   * Play
   */
  static async play() {
    await TrackPlayer.play()
    useAudioStore.getState().setPlaying(true)
  }

  /**
   * Pause
   */
  static async pause() {
    await TrackPlayer.pause()
    useAudioStore.getState().setPlaying(false)
  }

  /**
   * Skip to next track
   */
  static async skipToNext() {
    try {
      await TrackPlayer.skipToNext()
      useAudioStore.getState().nextTrack()

      // Auto-play next track
      const settings = useUserProgressStore.getState().settings
      if (settings.autoAdvanceToNext) {
        await TrackPlayer.play()
        useAudioStore.getState().setPlaying(true)
      }
    } catch (error) {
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
        useAudioStore.getState().setPosition(0)
      } else {
        await TrackPlayer.skipToPrevious()
        useAudioStore.getState().previousTrack()
      }
    } catch (error) {
      console.log("No previous track")
    }
  }

  /**
   * Seek to position
   */
  static async seekTo(positionSec: number) {
    await TrackPlayer.seekTo(positionSec)
    useAudioStore.getState().setPosition(positionSec)
  }

  /**
   * Set playback speed
   */
  static async setSpeed(speed: number) {
    await TrackPlayer.setRate(speed)
    useAudioStore.getState().setSpeed(speed as PlaybackSpeed)
  }

  /**
   * Skip to queue index
   */
  static async skipToQueueIndex(index: number) {
    try {
      await TrackPlayer.skip(index)
      useAudioStore.getState().skipToQueueIndex(index)
      await TrackPlayer.play()
      useAudioStore.getState().setPlaying(true)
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
    useAudioStore.getState().reset()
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
   * Setup event listeners
   * Call this once in the app root
   */
  static setupEventListeners() {
    // Track changed
    TrackPlayer.addEventListener(Event.PlaybackActiveTrackChanged, async (event) => {
      if (event.index !== undefined && event.index !== null) {
        const track = await TrackPlayer.getTrack(event.index)
        if (track) {
          const audioStore = useAudioStore.getState()
          audioStore.setCurrentPoi(track.id as string, audioStore.currentTourId || "")
          audioStore.setPosition(0)
        }
      }
    })

    // Playback state changed
    TrackPlayer.addEventListener(Event.PlaybackState, (event) => {
      const audioStore = useAudioStore.getState()
      audioStore.setPlaying(event.state === State.Playing)
    })

    // Progress update
    TrackPlayer.addEventListener(Event.PlaybackProgressUpdated, (event) => {
      const audioStore = useAudioStore.getState()
      audioStore.setPosition(event.position)
      audioStore.setDuration(event.duration)

      // Save position to progress store every 5 seconds
      if (
        Math.floor(event.position) % 5 === 0 &&
        audioStore.currentPoiId &&
        audioStore.currentTourId
      ) {
        const progressStore = useUserProgressStore.getState()
        progressStore.setLastPlayedPoi(
          audioStore.currentTourId,
          audioStore.currentPoiId,
          event.position,
        )
      }

      // Auto-mark as visited when 90% complete
      if (
        event.duration > 0 &&
        event.position / event.duration >= 0.9 &&
        audioStore.currentPoiId &&
        audioStore.currentTourId
      ) {
        const progressStore = useUserProgressStore.getState()
        if (!progressStore.isPoiVisited(audioStore.currentTourId, audioStore.currentPoiId)) {
          progressStore.markPoiVisited(audioStore.currentTourId, audioStore.currentPoiId, true)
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
