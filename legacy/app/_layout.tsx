import '@/global.css';
import { audioPlayer } from '@/services/audio-player-service';
import { PlaybackService, setupTrackPlayer } from '@/services/track-player-service';
import { useUserProgressStore } from '@/store/user-progress-store';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import TrackPlayer from 'react-native-track-player';
import MiniPlayer from '@/components/audio/MiniPlayer';

// Register the TrackPlayer playback service at module level
// This must be called before any component renders to enable background audio
TrackPlayer.registerPlaybackService(() => PlaybackService);

export default function RootLayout() {
  const loadProgress = useUserProgressStore((state) => state.loadProgress);
  const loadSettings = useUserProgressStore((state) => state.loadSettings);

  useEffect(() => {
    // Initialize app
    async function initializeApp() {
      try {
        // Setup TrackPlayer
        await setupTrackPlayer();

        // Setup event listeners
        audioPlayer.setupEventListeners();

        // Load user progress and settings
        await Promise.all([loadProgress(), loadSettings()]);

        console.log('App initialized successfully');
      } catch (error) {
        console.error('Failed to initialize app:', error);
      }
    }

    initializeApp();
  }, [loadProgress, loadSettings]);

  return (
    <SafeAreaProvider>
      <StatusBar style="auto" />
      <Stack screenOptions={{ headerShown: false }}>
        {/* File-based routing - routes are auto-generated from file structure */}
        {/* Individual screens can set their own options using <Stack.Screen options={...} /> */}
      </Stack>
      <MiniPlayer />
    </SafeAreaProvider>
  );
}
