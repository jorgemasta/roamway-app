import { useMemo, useEffect } from "react"
import {
  View,
  Pressable,
  ViewStyle,
  TextStyle,
  ImageStyle,
  StyleSheet,
  Platform,
} from "react-native"
import { LinearGradient } from "expo-linear-gradient"
import { AppleMaps, GoogleMaps } from "expo-maps"
import { RotateCcw, RotateCw, Navigation } from "lucide-react-native"
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  interpolate,
  Extrapolation,
} from "react-native-reanimated"
import TrackPlayer, { useProgress, useActiveTrack } from "react-native-track-player"

import { AutoImage } from "@/components/AutoImage"
import { PlayPauseButton } from "@/components/PlayPauseButton"
import { Progress } from "@/components/Progress"
import { Screen } from "@/components/Screen"
import { Text } from "@/components/Text"
import { useImageColors, darkenColor } from "@/hooks/useImageColors"
import { audioPlayer, type ExtendedTrack } from "@/services/audioPlayer"
import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"
import { openDirections } from "@/utils/mapLinking"

/**
 * Full-Screen Player Modal
 * Spotify/YouTube Music style player that slides up from bottom
 * Features dynamic gradient background extracted from artwork
 */
export default function PlayerScreen() {
  const { theme, themed, themeContext } = useAppTheme()
  const { colors, spacing } = theme
  const isDark = themeContext === "dark"

  // Use TrackPlayer hooks for playback state (best practice per docs)
  const activeTrack = useActiveTrack() as ExtendedTrack | null
  const { position, duration } = useProgress()

  const durationSec = duration

  // Get data from track metadata (passed when playTour is called)
  const poiTitle = activeTrack?.title || ""
  const tourTitle = activeTrack?.album || "" // Using album field for tour name
  const poiImageUrl = activeTrack?.artwork as string | undefined

  // Check if we should show location hint (between 0 and 0.2 seconds with location info)
  const hasLocationInfo =
    activeTrack?.latitude && activeTrack?.longitude && activeTrack?.viewingHint != null
  const showLocationHint = position >= 0 && position <= 1 && hasLocationInfo

  // Smooth transition animation following Emil Kowalski patterns
  const transitionProgress = useSharedValue(showLocationHint ? 1 : 0)

  useEffect(() => {
    transitionProgress.value = withTiming(showLocationHint ? 1 : 0, {
      duration: 400,
    })
  }, [showLocationHint, transitionProgress])

  // Animated styles for cross-fade transition
  const hintAnimatedStyle = useAnimatedStyle(() => {
    const opacity = interpolate(transitionProgress.value, [0, 1], [0, 1], Extrapolation.CLAMP)
    const scale = interpolate(transitionProgress.value, [0, 1], [0.95, 1], Extrapolation.CLAMP)
    return {
      opacity,
      transform: [{ scale }],
    }
  })

  const imageAnimatedStyle = useAnimatedStyle(() => {
    const opacity = interpolate(transitionProgress.value, [0, 1], [1, 0], Extrapolation.CLAMP)
    const scale = interpolate(transitionProgress.value, [0, 1], [1, 0.95], Extrapolation.CLAMP)
    return {
      opacity,
      transform: [{ scale }],
    }
  })

  // Extract colors from the artwork for dynamic background
  const imageColors = useImageColors(poiImageUrl)

  // Create gradient colors and screen background based on extracted colors
  const { gradientColors, screenBackgroundColor } = useMemo(() => {
    if (imageColors.isLoading || !poiImageUrl) {
      // Default dark gradient while loading
      const defaultBottom = "#050508"
      return {
        gradientColors: ["#0a0a12", "#080810", defaultBottom] as const,
        screenBackgroundColor: defaultBottom,
      }
    }

    // Create a subtle, darker gradient
    // Darken colors significantly and keep them close together for subtlety
    const baseColor = darkenColor(imageColors.primary, 60)
    const midColor = darkenColor(imageColors.background, 65)
    const bottomColor = darkenColor(imageColors.background, 70)

    // Use the exact same bottomColor for both gradient and screen background
    return {
      gradientColors: [baseColor, midColor, bottomColor] as const,
      screenBackgroundColor: bottomColor,
    }
  }, [imageColors, poiImageUrl])

  const handleTogglePlayback = async () => {
    await audioPlayer.togglePlayback()
  }

  const handleSkipBack = async () => {
    const { position } = await TrackPlayer.getProgress()
    const newPosition = Math.max(0, position - 15)
    await audioPlayer.seekTo(newPosition)
  }

  const handleSkipForward = async () => {
    const { position } = await TrackPlayer.getProgress()
    const newPosition = Math.min(durationSec, position + 15)
    await audioPlayer.seekTo(newPosition)
  }

  // Location hint data - safely extract coordinates
  const latitude = activeTrack?.latitude
  const longitude = activeTrack?.longitude
  const hasCoordinates = latitude != null && longitude != null
  const hasViewingHint = !!activeTrack?.viewingHint

  const cameraPosition = useMemo(() => {
    if (!hasCoordinates || !latitude || !longitude) {
      return {
        coordinates: { latitude: 0, longitude: 0 },
        zoom: 12,
      }
    }

    return {
      coordinates: {
        latitude,
        longitude,
      },
      zoom: 16,
    }
  }, [hasCoordinates, latitude, longitude])

  const appleAnnotation = useMemo(() => {
    if (!hasCoordinates || !latitude || !longitude || !activeTrack) return null

    return {
      id: activeTrack.id || "poi-marker",
      coordinates: {
        latitude,
        longitude,
      },
      title: activeTrack.title || "Location",
      text: "📍",
      backgroundColor: colors.transparent,
      textColor: colors.palette.neutral100,
    }
  }, [
    hasCoordinates,
    latitude,
    longitude,
    activeTrack,
    colors.transparent,
    colors.palette.neutral100,
  ])

  const googleMarker = useMemo(() => {
    if (!hasCoordinates || !latitude || !longitude || !activeTrack) return null

    return {
      id: activeTrack.id || "poi-marker",
      coordinates: {
        latitude,
        longitude,
      },
      title: activeTrack.title || "Location",
    }
  }, [hasCoordinates, latitude, longitude, activeTrack])

  const handleOpenDirections = async () => {
    if (!hasCoordinates || !latitude || !longitude || !activeTrack) return

    await openDirections({
      latitude,
      longitude,
      label: activeTrack.title,
    })
  }

  // Don't render if no track data (hooks will populate quickly)
  if (!activeTrack) {
    return null
  }

  return (
    <Screen
      preset="fixed"
      safeAreaEdges={["bottom"]}
      backgroundColor={screenBackgroundColor}
      contentContainerStyle={themed($screen)}
    >
      {/* Dynamic Gradient Background - Subtle and Dark */}
      <LinearGradient
        colors={gradientColors}
        locations={[0, 0.5, 0.7]}
        style={StyleSheet.absoluteFill}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
      />

      {/* Very subtle overlay for depth */}
      <LinearGradient
        colors={["transparent", "rgba(0,0,0,0.15)", "transparent"]}
        style={StyleSheet.absoluteFill}
        locations={[0, 0.85, 1]}
        start={{ x: 0.5, y: 0.5 }}
        end={{ x: 0.5, y: 1 }}
      />

      <View style={$container}>
        {/* Drag Handle */}
        <View style={themed($dragHandleContainer)}>
          <View style={$dragHandle} />
        </View>

        {/* POI Image/Artwork or Location Hint with smooth cross-fade transition */}
        <View style={themed($imageContainer)}>
          {/* Location Hint - Animated */}
          {hasLocationInfo && (
            <Animated.View
              style={[themed($locationHintContainer), themed($overlay), hintAnimatedStyle]}
              pointerEvents={showLocationHint ? "auto" : "none"}
            >
              {/* Map Section */}
              {hasCoordinates && (
                <>
                  <View style={themed($mapCard)}>
                    <View style={themed($mapContainer)}>
                      {Platform.OS === "ios" && appleAnnotation ? (
                        <AppleMaps.View
                          style={$map}
                          cameraPosition={cameraPosition}
                          annotations={[appleAnnotation]}
                          uiSettings={{
                            compassEnabled: false,
                            scaleBarEnabled: false,
                            togglePitchEnabled: false,
                            myLocationButtonEnabled: false,
                          }}
                        />
                      ) : Platform.OS === "android" && googleMarker ? (
                        <GoogleMaps.View
                          style={$map}
                          cameraPosition={cameraPosition}
                          markers={[googleMarker]}
                          uiSettings={{
                            compassEnabled: false,
                            myLocationButtonEnabled: false,
                            zoomControlsEnabled: false,
                            mapToolbarEnabled: false,
                            scrollGesturesEnabled: false,
                            zoomGesturesEnabled: false,
                            rotationGesturesEnabled: false,
                          }}
                          colorScheme={
                            isDark
                              ? GoogleMaps.MapColorScheme.DARK
                              : GoogleMaps.MapColorScheme.LIGHT
                          }
                        />
                      ) : null}

                      {/* Get Directions Button - Overlay */}
                      <Pressable
                        onPress={handleOpenDirections}
                        style={({ pressed }) => [
                          themed($directionsButton),
                          pressed && $directionsButtonPressed,
                        ]}
                      >
                        <Navigation size={16} color={colors.palette.neutral100} />
                        <Text
                          tx="viewingHintSheet:getDirections"
                          weight="medium"
                          size="xs"
                          style={themed($directionsButtonText)}
                        />
                      </Pressable>
                    </View>
                  </View>

                  {/* Coordinates Disclaimer */}
                  <Text
                    tx="viewingHintSheet:coordinatesDisclaimer"
                    size="xxs"
                    style={themed($disclaimer)}
                  />
                </>
              )}

              {/* Viewing Hint Section */}
              {hasViewingHint && (
                <View style={themed($hintSection)}>
                  <View style={$hintHeader}>
                    <Text
                      tx="viewingHintSheet:positionYourself"
                      weight="semiBold"
                      size="sm"
                      style={themed($hintLabel)}
                    />
                  </View>
                  <Text text={activeTrack.viewingHint ?? ""} size="sm" style={themed($hintText)} />
                  <Text
                    tx="viewingHintSheet:whenReadyPressPlay"
                    size="xs"
                    style={themed($readyText)}
                  />
                </View>
              )}
            </Animated.View>
          )}

          {/* POI Image - Animated */}
          {poiImageUrl ? (
            <Animated.View
              style={[themed($overlay), $overlayImage, imageAnimatedStyle]}
              pointerEvents={showLocationHint ? "none" : "auto"}
            >
              <View style={$imageWrapper}>
                <AutoImage
                  source={{ uri: poiImageUrl }}
                  style={themed($image)}
                  resizeMode="cover"
                />
                {/* Subtle shadow under the image */}
                <View style={themed($imageShadow)} />
              </View>
            </Animated.View>
          ) : (
            <Animated.View
              style={[themed($imagePlaceholder), themed($overlay), imageAnimatedStyle]}
              pointerEvents={showLocationHint ? "none" : "auto"}
            >
              <Text text={poiTitle.charAt(0)} size="xxl" weight="bold" style={$placeholderText} />
            </Animated.View>
          )}
        </View>
      </View>

      {/* Content */}
      <View style={[$content, { paddingHorizontal: spacing.md }]}>
        {/* Title and Tour */}
        <View style={$titleSection}>
          <Text text={poiTitle} weight="medium" size="lg" numberOfLines={3} style={$title} />
          <Text text={tourTitle} size="sm" numberOfLines={1} style={$tourTitle} />
        </View>

        {/* Progress Bar */}
        <View style={[$progressSection, { marginTop: spacing.xl }]}>
          <Progress />
        </View>

        {/* Controls */}
        <View style={themed($controls)}>
          {/* Skip Back 15s */}
          <Pressable onPress={handleSkipBack} style={$skipButton} hitSlop={8}>
            <View style={themed($skipButtonContainer)}>
              <Text text="15" size="xs" weight="semiBold" style={$skipButtonText} />
            </View>
            <RotateCcw size={50} color="#FFFFFF" style={$skipIcon} strokeWidth={1.5} />
          </Pressable>

          {/* Play/Pause */}
          <PlayPauseButton
            onPress={handleTogglePlayback}
            size={40}
            playColor="#102A43"
            pauseColor="#102A43"
            buttonStyle={$playButton}
            iconContainerStyle={$iconContainer}
            hitSlop={12}
          />

          {/* Skip Forward 15s */}
          <Pressable onPress={handleSkipForward} style={$skipButton} hitSlop={8}>
            <View style={themed($skipButtonContainer)}>
              <Text text="15" size="xs" weight="semiBold" style={$skipButtonText} />
            </View>
            <RotateCw size={50} color="#FFFFFF" style={$skipIcon} strokeWidth={1.5} />
          </Pressable>
        </View>
      </View>
    </Screen>
  )
}

const $screen: ThemedStyle<ViewStyle> = () => ({
  flex: 1,
  justifyContent: "flex-end",
})

const $container: ViewStyle = {
  flex: 1,
}

const $dragHandleContainer: ThemedStyle<ViewStyle> = (theme) => ({
  alignItems: "center",
  paddingTop: theme.spacing.md,
  paddingBottom: theme.spacing.xs,
})

const $dragHandle: ViewStyle = {
  width: 36,
  height: 5,
  borderRadius: 3,
  backgroundColor: "rgba(255,255,255,0.3)",
}

const $imageContainer: ThemedStyle<ViewStyle> = (theme) => ({
  flex: 1,
  // paddingHorizontal: theme.spacing.md,
  marginTop: theme.spacing.xxl,
  marginBottom: theme.spacing.lg,
  width: "100%",
  position: "relative",
})

const $overlay: ThemedStyle<ViewStyle> = (theme) => ({
  position: "absolute",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  paddingHorizontal: theme.spacing.md,
})

const $overlayImage: ViewStyle = {
  alignItems: "center",
  justifyContent: "center",
}

const $imageWrapper: ViewStyle = {
  // width: "100%",
  alignItems: "center",
  justifyContent: "center",
  position: "relative",
}

const $image: ThemedStyle<ImageStyle> = () => ({
  width: "100%",
  height: "auto",
  maxHeight: "100%",
  aspectRatio: 1,
  borderRadius: 12,
})

const $imageShadow: ThemedStyle<ViewStyle> = () => ({
  position: "absolute",
  bottom: -20,
  left: "5%",
  right: "5%",
  height: 40,
  backgroundColor: "rgba(0,0,0,0.4)",
  borderRadius: 20,
  transform: [{ scaleY: 0.3 }],
  zIndex: -1,
})

const $imagePlaceholder: ThemedStyle<ViewStyle> = () => ({
  width: "100%",
  maxWidth: 300,
  aspectRatio: 1,
  borderRadius: 12,
  backgroundColor: "rgba(255,255,255,0.1)",
  alignItems: "center",
  justifyContent: "center",
})

const $placeholderText: TextStyle = {
  color: "rgba(255,255,255,0.5)",
}

const $content: ViewStyle = {
  justifyContent: "space-between",
  paddingBottom: 32,
  alignSelf: "stretch",
}

const $titleSection: ViewStyle = {
  alignItems: "flex-start",
  width: "100%",
  paddingTop: 16,
}

const $title: TextStyle = {
  textAlign: "left",
  lineHeight: 24,
  color: "#FFFFFF", // Force white on dark background
}

const $tourTitle: TextStyle = {
  textAlign: "left",
  color: "rgba(255,255,255,0.7)",
}

const $progressSection: ViewStyle = {
  width: "100%",
}

const $controls: ThemedStyle<ViewStyle> = (theme) => ({
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "center",
  gap: 32,
  height: 64,
  marginTop: theme.spacing.xl,
})

const $skipButton: ViewStyle = {
  alignItems: "center",
  justifyContent: "center",
  minWidth: 60,
}

const $skipButtonContainer: ThemedStyle<ViewStyle> = (_theme) => ({
  width: 32,
  height: 32,
  borderRadius: 16,
  alignItems: "center",
  justifyContent: "center",
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: [{ translateX: -16 }, { translateY: -24 }],
})

const $skipButtonText: TextStyle = {
  color: "#FFFFFF", // Force white on dark background
}

const $skipIcon: ViewStyle = {}

const $playButton: ViewStyle = {
  width: 80,
  height: 80,
  borderRadius: 40,
  alignItems: "center",
  justifyContent: "center",
  backgroundColor: "#FFFFFF", // Force white on dark background
}

const $iconContainer: ViewStyle = {
  width: 40,
  height: 40,
}

// Location Hint Styles
const $locationHintContainer: ThemedStyle<ViewStyle> = () => ({
  flex: 1,
  width: "100%",
})

const $mapCard: ThemedStyle<ViewStyle> = (theme) => ({
  flex: 1,
  borderStartEndRadius: 12,
  borderStartStartRadius: 12,
  overflow: "hidden",
  backgroundColor: theme.colors.palette.neutral100,
  borderWidth: StyleSheet.hairlineWidth,
  borderColor: theme.colors.separator,
})

const $mapContainer: ThemedStyle<ViewStyle> = (theme) => ({
  flex: 1,
  width: "100%",
  backgroundColor: theme.colors.palette.neutral200,
})

const $map: ViewStyle = {
  flex: 1,
}

const $directionsButton: ThemedStyle<ViewStyle> = (theme) => ({
  position: "absolute",
  bottom: 8,
  right: 8,
  flexDirection: "row",
  alignItems: "center",
  gap: 6,
  backgroundColor: theme.colors.primary,
  paddingHorizontal: theme.spacing.sm,
  paddingVertical: 6,
  borderRadius: 8,
  shadowColor: "#000",
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.2,
  shadowRadius: 4,
  elevation: 4,
})

const $directionsButtonPressed: ViewStyle = {
  opacity: 0.8,
}

const $directionsButtonText: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.palette.neutral100,
})

const $disclaimer: ThemedStyle<TextStyle> = (theme) => ({
  // color: theme.colors.palette.accent100,
  backgroundColor: theme.colors.palette.neutral100,
  textAlign: "left",
  paddingHorizontal: theme.spacing.md,
  paddingVertical: theme.spacing.xs,
})

const $hintSection: ThemedStyle<ViewStyle> = (theme) => ({
  backgroundColor: theme.colors.palette.neutral100,
  padding: theme.spacing.md,
  paddingTop: theme.spacing.xs,
  borderEndEndRadius: 12,
  borderEndStartRadius: 12,
})

const $hintHeader: ViewStyle = {
  flexDirection: "row",
  alignItems: "center",
  gap: 8,
  marginBottom: 8,
}

const $hintLabel: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.primary,
})

const $hintText: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.text,
  lineHeight: 22,
})

const $readyText: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.textDim,
  marginTop: 8,
  opacity: 0.7,
})
