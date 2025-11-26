import { useEffect, useState } from "react"
import { Stack, SplashScreen } from "expo-router"
import { useFonts } from "@expo-google-fonts/space-grotesk"
import { QueryClientProvider } from "@tanstack/react-query"
import { KeyboardProvider } from "react-native-keyboard-controller"
import { initialWindowMetrics, SafeAreaProvider } from "react-native-safe-area-context"
import TrackPlayer from "react-native-track-player"

import { initI18n } from "@/i18n"
import { audioPlayer } from "@/services/audioPlayer"
import { queryClient } from "@/services/queryClient"
import { setupTrackPlayer, PlaybackService } from "@/services/trackPlayer"
import { ThemeProvider } from "@/theme/context"
import { customFontsToLoad } from "@/theme/typography"
import { loadDateFnsLocale } from "@/utils/formatDate"

SplashScreen.preventAutoHideAsync()

if (__DEV__) {
  // Load Reactotron configuration in development. We don't want to
  // include this in our production bundle, so we are using `if (__DEV__)`
  // to only execute this in development.
  require("@/devtools/ReactotronConfig")
}

export default function Root() {
  const [fontsLoaded, fontError] = useFonts(customFontsToLoad)
  const [isI18nInitialized, setIsI18nInitialized] = useState(false)
  const [isTrackPlayerInitialized, setIsTrackPlayerInitialized] = useState(false)

  // Initialize i18n
  useEffect(() => {
    initI18n()
      .then(() => setIsI18nInitialized(true))
      .then(() => loadDateFnsLocale())
  }, [])

  // Initialize TrackPlayer
  useEffect(() => {
    let isMounted = true

    const initializeTrackPlayer = async () => {
      try {
        // Register playback service for background playback (if available)
        try {
          await TrackPlayer.registerPlaybackService(() => PlaybackService)
        } catch (serviceError) {
          // Service registration might not be needed or available in all environments
          console.warn("Playback service registration skipped:", serviceError)
        }

        // Setup and initialize TrackPlayer
        await setupTrackPlayer()

        // Setup event listeners
        audioPlayer.setupEventListeners()

        if (isMounted) {
          setIsTrackPlayerInitialized(true)
        }
      } catch (error) {
        console.error("Failed to initialize TrackPlayer:", error)
        if (isMounted) {
          setIsTrackPlayerInitialized(true) // Still allow app to continue
        }
      }
    }

    initializeTrackPlayer()

    return () => {
      isMounted = false
    }
  }, [])

  const loaded = fontsLoaded && isI18nInitialized && isTrackPlayerInitialized

  useEffect(() => {
    if (fontError) throw fontError
  }, [fontError])

  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync()
    }
  }, [loaded])

  if (!loaded) {
    return null
  }

  return (
    <QueryClientProvider client={queryClient}>
      <SafeAreaProvider initialMetrics={initialWindowMetrics}>
        <ThemeProvider>
          <KeyboardProvider>
            <Stack
              screenOptions={{
                headerShown: false,
              }}
            >
              <Stack.Screen
                name="player"
                options={{
                  presentation: "modal",
                  gestureEnabled: true,
                  animation: "slide_from_bottom",
                }}
              />
            </Stack>
          </KeyboardProvider>
        </ThemeProvider>
      </SafeAreaProvider>
    </QueryClientProvider>
  )
}
