import { useEffect, useRef } from "react"
import { Animated, Pressable, View, type ViewStyle, type TextStyle } from "react-native"
import { useRouter } from "expo-router"
import { Play, Pause } from "lucide-react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"

import { audioPlayer } from "@/services/audioPlayer"
import { useAudioStore } from "@/stores/useAudioStore"
import { useTourStore } from "@/stores/useTourStore"
import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"

import { Text } from "./Text"

/**
 * Mini Player Component
 * Floating player bar above tab bar (Spotify/YouTube Music style)
 */
export default function MiniPlayer() {
  const router = useRouter()
  const insets = useSafeAreaInsets()
  const { theme, themed } = useAppTheme()
  const { colors } = theme

  const currentPoiId = useAudioStore((state) => state.currentPoiId)
  const currentTourId = useAudioStore((state) => state.currentTourId)
  const isPlaying = useAudioStore((state) => state.isPlaying)
  const isMiniPlayerVisible = useAudioStore((state) => state.isMiniPlayerVisible)

  const getPoiById = useTourStore((state) => state.getPoiById)
  const getTourById = useTourStore((state) => state.getTourById)

  const slideAnim = useRef(new Animated.Value(0)).current

  const poi = currentPoiId ? getPoiById(currentPoiId) : null
  const tour = currentTourId ? getTourById(currentTourId) : null

  // Animate slide in/out
  useEffect(() => {
    const shouldShow = isMiniPlayerVisible && currentPoiId !== null
    Animated.timing(slideAnim, {
      toValue: shouldShow ? 1 : 0,
      duration: 300,
      useNativeDriver: true,
    }).start()
  }, [isMiniPlayerVisible, currentPoiId, slideAnim])

  const handleTogglePress = async () => {
    if (isPlaying) {
      await audioPlayer.pause()
    } else {
      await audioPlayer.play()
    }
  }

  const handlePress = () => {
    if (currentTourId) {
      router.push(`/(tabs)/(explore)/tour/${currentTourId}`)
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
      <Pressable onPress={handlePress} style={$content}>
        {/* Thumbnail/Image */}
        <View style={themed($thumbnail)}>
          {poi.imageUrl ? (
            <View style={$thumbnailPlaceholder} />
          ) : (
            <View style={themed($thumbnailIcon)} />
          )}
        </View>

        {/* Info */}
        <View style={$info}>
          <Text text={poi.title} weight="semiBold" size="md" numberOfLines={1} />
          <Text text={tour.title} size="sm" style={$tourTitle} numberOfLines={1} />
        </View>

        {/* Controls */}
        <Pressable
          onPress={handleTogglePress}
          style={themed($playButton)}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          {isPlaying ? (
            <Pause size={20} color={colors.palette.neutral100} />
          ) : (
            <Play size={20} color={colors.palette.neutral100} />
          )}
        </Pressable>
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
})

const $content: ViewStyle = {
  alignItems: "center",
  flexDirection: "row",
  paddingHorizontal: 16,
  paddingVertical: 12,
}

const $thumbnail: ThemedStyle<ViewStyle> = (theme) => ({
  alignItems: "center",
  borderRadius: 8,
  height: 48,
  justifyContent: "center",
  marginRight: 12,
  width: 48,
  backgroundColor: theme.colors.palette.neutral200,
})

const $thumbnailPlaceholder: ViewStyle = {
  borderRadius: 4,
  height: 24,
  width: 24,
}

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

const $tourTitle: TextStyle = {
  marginTop: 2,
}

const $playButton: ThemedStyle<ViewStyle> = (theme) => ({
  alignItems: "center",
  borderRadius: 20,
  height: 40,
  justifyContent: "center",
  width: 40,
  backgroundColor: theme.colors.primary,
})
