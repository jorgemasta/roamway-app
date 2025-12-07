import TrackPlayer, {
  AppKilledPlaybackBehavior,
  Capability,
  Event,
} from "react-native-track-player"

/**
 * TrackPlayer service setup and event handlers
 * This file configures the audio player for background playback
 */
export async function setupTrackPlayer() {
  let isSetup = false

  try {
    // Check if already setup
    await TrackPlayer.getActiveTrackIndex()
    isSetup = true
  } catch {
    // Not setup yet
    isSetup = false
  }

  if (!isSetup) {
    await TrackPlayer.setupPlayer({
      autoHandleInterruptions: true,
    })

    await TrackPlayer.updateOptions({
      android: {
        appKilledPlaybackBehavior: AppKilledPlaybackBehavior.ContinuePlayback,
      },
      forwardJumpInterval: 15,
      backwardJumpInterval: 15,
      capabilities: [
        Capability.Play,
        Capability.Pause,
        Capability.JumpForward,
        Capability.JumpBackward,
        Capability.SeekTo,
        Capability.Stop,
      ],
      compactCapabilities: [
        Capability.Play,
        Capability.Pause,
        Capability.JumpForward,
        Capability.JumpBackward,
      ],
      progressUpdateEventInterval: 1,
    })
  }

  return isSetup
}

/**
 * Playback Service
 * Handles remote events from lock screen, Control Center, Smart Island, etc.
 * Must be simple and lightweight as it runs in background
 * Best practice: Only handle remote events, no business logic
 *
 * This async function is called by TrackPlayer when the service is registered.
 * It sets up event listeners for remote control events.
 */
export async function PlaybackService() {
  TrackPlayer.addEventListener(Event.RemotePlay, () => {
    TrackPlayer.play()
  })

  TrackPlayer.addEventListener(Event.RemotePause, () => {
    TrackPlayer.pause()
  })

  // Handle RemoteJumpForward - iOS will show 15-second forward button on lock screen
  TrackPlayer.addEventListener(Event.RemoteJumpForward, async (event) => {
    const { position, duration } = await TrackPlayer.getProgress()
    const jumpInterval = event.interval || 15
    const newPosition = Math.min(duration, position + jumpInterval)
    await TrackPlayer.seekTo(newPosition)
  })

  // Handle RemoteJumpBackward - iOS will show 15-second backward button on lock screen
  TrackPlayer.addEventListener(Event.RemoteJumpBackward, async (event) => {
    const { position } = await TrackPlayer.getProgress()
    const jumpInterval = event.interval || 15
    const newPosition = Math.max(0, position - jumpInterval)
    await TrackPlayer.seekTo(newPosition)
  })

  TrackPlayer.addEventListener(Event.RemoteSeek, (event) => {
    TrackPlayer.seekTo(event.position)
  })

  TrackPlayer.addEventListener(Event.RemoteStop, () => {
    TrackPlayer.stop()
  })
}

// Export TrackPlayer for convenience
export { TrackPlayer }
