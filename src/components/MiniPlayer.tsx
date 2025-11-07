import { useEffect, useRef } from "react"
import { Animated, Pressable, View, type ViewStyle, ImageStyle } from "react-native"
import { useRouter } from "expo-router"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { useActiveTrack, useProgress } from "react-native-track-player"

import { audioPlayer } from "@/services/audioPlayer"
import { useTourStore } from "@/stores/useTourStore"
import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"

import { AutoImage } from "./AutoImage"
import { PlayPauseButton } from "./PlayPauseButton"
import { Text } from "./Text"

/**
 * Mini Player height in pixels
 * Centralized constant for use across the app
 */
export const MINI_PLAYER_HEIGHT = 72

/**
 * Mini Player Component
 * Floating player bar above tab bar (Spotify/YouTube Music style)
 */
export default function MiniPlayer() {
  const router = useRouter()
  const insets = useSafeAreaInsets()
  const { theme, themed } = useAppTheme()
  const { colors } = theme

  // Use TrackPlayer hooks for playback state (best practice per docs)
  const activeTrack = useActiveTrack()
  const { position, duration } = useProgress()

  // Get current POI ID from active track (track IDs match POI IDs)
  const currentPoiId = activeTrack?.id as string | undefined

  const getPoiById = useTourStore((state) => state.getPoiById)
  const getTourById = useTourStore((state) => state.getTourById)

  const slideAnim = useRef(new Animated.Value(0)).current

  // Derive POI and Tour from active track
  const poi = currentPoiId ? getPoiById(currentPoiId) : null
  const tour = poi ? getTourById(poi.tourId) : null

  // Show mini player when there's an active track
  const isMiniPlayerVisible = !!activeTrack

  // Animate slide in/out
  useEffect(() => {
    Animated.timing(slideAnim, {
      toValue: isMiniPlayerVisible ? 1 : 0,
      duration: 300,
      useNativeDriver: true,
    }).start()
  }, [isMiniPlayerVisible, slideAnim])

  const handleTogglePress = async () => {
    await audioPlayer.togglePlayback()
  }

  const handlePress = () => {
    if (currentPoiId) {
      router.push("/player")
    }
  }

  // Don't render if not visible
  if (!isMiniPlayerVisible || !currentPoiId || !poi || !tour) {
    return null
  }

  const translateY = slideAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [100, 0],
  })

  // Tab bar height + safe area bottom
  const tabBarHeight = 60 + Math.max(insets.bottom, 8)
  const miniPlayerBottom = tabBarHeight

  // Calculate progress percentage
  const progressPercentage = duration > 0 ? (position / duration) * 100 : 0

  return (
    <Animated.View
      style={[
        themed($container),
        {
          bottom: miniPlayerBottom,
          transform: [{ translateY }],
        },
      ]}
    >
      {/* Progress Bar */}
      {duration > 0 && duration !== Infinity && (
        <View style={themed($progressBarContainer)}>
          <View style={[themed($progressBarFill), { width: `${progressPercentage}%` }]} />
        </View>
      )}

      <Pressable onPress={handlePress} style={$content}>
        {/* Thumbnail/Image */}
        <View style={themed($thumbnail)}>
          {poi.imageUrl ? (
            <AutoImage source={{ uri: poi.imageUrl }} style={themed($thumbnail)} />
          ) : (
            <View style={themed($thumbnailIcon)} />
          )}
        </View>

        {/* Info */}
        <View style={$info}>
          <Text text={poi.title} weight="semiBold" size="md" numberOfLines={1} />
          <Text text={tour.title} size="xs" numberOfLines={1} />
        </View>

        {/* Controls */}
        <PlayPauseButton
          onPress={handleTogglePress}
          size={24}
          playColor={colors.primary}
          pauseColor={colors.textDim}
          iconContainerStyle={$iconContainer}
        />
      </Pressable>
    </Animated.View>
  )
}

const $container: ThemedStyle<ViewStyle> = (theme) => ({
  borderTopWidth: 1,
  elevation: 8,
  left: 0,
  position: "absolute",
  right: 0,
  backgroundColor: theme.colors.palette.neutral100,
  borderTopColor: theme.colors.separator,
  shadowColor: theme.colors.palette.neutral800,
  shadowOffset: { width: 0, height: -2 },
  shadowOpacity: 0.1,
  shadowRadius: 8,
  zIndex: 1000,
  height: MINI_PLAYER_HEIGHT,
})

const $content: ViewStyle = {
  alignItems: "center",
  flexDirection: "row",
  paddingHorizontal: 16,
  paddingVertical: 12,
}

const $thumbnail: ThemedStyle<ImageStyle> = (theme) => ({
  alignItems: "center",
  borderRadius: 8,
  height: 48,
  justifyContent: "center",
  marginRight: 12,
  width: 48,
  backgroundColor: theme.colors.palette.neutral200,
})

const $thumbnailIcon: ThemedStyle<ViewStyle> = (theme) => ({
  borderRadius: 4,
  height: 24,
  width: 24,
  backgroundColor: theme.colors.palette.neutral300,
})

const $info: ViewStyle = {
  flex: 1,
  marginRight: 12,
}

const $iconContainer: ViewStyle = {
  width: 24,
  height: 24,
}

const $progressBarContainer: ThemedStyle<ViewStyle> = (theme) => ({
  position: "absolute",
  bottom: 0,
  left: 0,
  right: 0,
  height: 2,
  backgroundColor: theme.colors.separator,
  zIndex: 1,
})

const $progressBarFill: ThemedStyle<ViewStyle> = (theme) => ({
  height: "100%",
  backgroundColor: theme.colors.primary,
})
