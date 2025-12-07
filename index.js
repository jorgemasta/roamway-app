// Custom entry point for expo-router with react-native-track-player
// The playback service MUST be registered at the entry point, before the app loads
// This ensures background audio controls work properly on iOS lock screen and Control Center

import "expo-router/entry"
import TrackPlayer from "react-native-track-player"

import { PlaybackService } from "./src/services/trackPlayer"

// Register playback service immediately after expo-router entry
// This is required for background playback controls to work
TrackPlayer.registerPlaybackService(() => PlaybackService)
