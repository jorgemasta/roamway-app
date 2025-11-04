import { useEffect } from "react"
import { View, Pressable, ViewStyle, TextStyle, ImageStyle } from "react-native"
import { useRouter } from "expo-router"
import { Play, Pause, RotateCcw, RotateCw } from "lucide-react-native"

import { AutoImage } from "@/components/AutoImage"
import { Screen } from "@/components/Screen"
import { Text } from "@/components/Text"
import { audioPlayer } from "@/services/audioPlayer"
import { useAudioStore } from "@/stores/useAudioStore"
import { useTourStore } from "@/stores/useTourStore"
import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"

/**
 * Full-Screen Player Modal
 * Spotify/YouTube Music style player that slides up from bottom
 */
export default function PlayerScreen() {
  const router = useRouter()
  const { theme, themed } = useAppTheme()
  const { colors, spacing } = theme

  const currentPoiId = useAudioStore((state) => state.currentPoiId)
  const currentTourId = useAudioStore((state) => state.currentTourId)
  const isPlaying = useAudioStore((state) => state.isPlaying)
  const positionSec = useAudioStore((state) => state.positionSec) || 300
  const durationSec = useAudioStore((state) => state.durationSec) || 2000

  const getPoiById = useTourStore((state) => state.getPoiById)
  const getTourById = useTourStore((state) => state.getTourById)

  const poi = currentPoiId ? getPoiById(currentPoiId) : null
  const tour = currentTourId ? getTourById(currentTourId) : null

  // Auto-dismiss if no POI is playing
  useEffect(() => {
    if (!currentPoiId || !poi || !tour) {
      router.back()
    }
  }, [currentPoiId, poi, tour, router])

  const handleTogglePlayback = async () => {
    if (isPlaying) {
      await audioPlayer.pause()
    } else {
      await audioPlayer.play()
    }
  }

  const handleSkipBack = async () => {
    const newPosition = Math.max(0, positionSec - 15)
    await audioPlayer.seekTo(newPosition)
  }

  const handleSkipForward = async () => {
    const newPosition = Math.min(durationSec, positionSec + 15)
    await audioPlayer.seekTo(newPosition)
  }

  // Format time helper
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    console.log({
      mins,
      secs,
      seconds,
    })
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  // Format remaining time (negative)
  const formatRemainingTime = (seconds: number) => {
    const remaining = durationSec - seconds
    const mins = Math.floor(remaining / 60)
    const secs = Math.floor(remaining % 60)
    return `-${mins}:${secs.toString().padStart(2, "0")}`
  }

  // Calculate progress percentage
  const progress = durationSec > 0 ? (positionSec / durationSec) * 100 : 0
  console.log("progress", progress)

  if (!poi || !tour) {
    return null
  }

  return (
    <Screen
      preset="fixed"
      safeAreaEdges={["bottom"]}
      backgroundColor={colors.primaryBackground}
      contentContainerStyle={themed($screen)}
    >
      <View style={$container}>
        {/* Drag Handle */}
        <View style={themed($dragHandleContainer)}>
          <View style={themed($dragHandle)} />
        </View>

        {/* POI Image/Artwork */}
        <View style={themed($imageContainer)}>
          {poi.imageUrl ? (
            <AutoImage
              source={{ uri: poi.imageUrl }}
              width={300}
              height={300}
              style={themed($image)}
              resizeMode="cover"
            />
          ) : (
            <View style={themed($imagePlaceholder)}>
              <Text
                text={poi.title.charAt(0)}
                size="xxl"
                weight="bold"
                style={themed($placeholderText)}
              />
            </View>
          )}
        </View>
      </View>

      {/* Content */}
      <View style={[$content, { paddingHorizontal: spacing.md }]}>
        {/* Title and Tour */}
        <View style={$titleSection}>
          <Text
            text={poi.title}
            weight="medium"
            size="lg"
            numberOfLines={3}
            style={[themed($title), { marginTop: spacing.md }]}
          />
          <Text
            text={tour.title}
            size="sm"
            numberOfLines={1}
            style={[themed($tourTitle), { marginTop: spacing.xs }]}
          />
        </View>

        {/* Progress Bar */}
        <View style={[$progressSection, { marginTop: spacing.xl }]}>
          <View style={themed($progressBarContainer)}>
            <View style={[$progressBar, { backgroundColor: colors.palette.overlay50 }]}>
              <View
                style={[
                  $progressFill,
                  { width: `${progress}%`, backgroundColor: colors.palette.neutral100 },
                ]}
              />
            </View>
          </View>
          <View style={$timeLabels}>
            <Text text={formatTime(positionSec)} size="xxs" style={themed($timeText)} />
            <Text text={formatRemainingTime(positionSec)} size="xxs" style={themed($timeText)} />
          </View>
        </View>

        {/* Controls */}
        <View style={themed($controls)}>
          {/* Skip Back 15s */}
          <Pressable onPress={handleSkipBack} style={$skipButton} hitSlop={8}>
            <View style={themed($skipButtonContainer)}>
              <Text text="15" size="xs" weight="semiBold" style={themed($skipButtonText)} />
            </View>
            <RotateCcw
              size={40}
              color={colors.palette.neutral100}
              style={$skipIcon}
              strokeWidth={1.5}
            />
          </Pressable>

          {/* Play/Pause */}
          <Pressable
            onPress={handleTogglePlayback}
            style={[$playButton, { backgroundColor: colors.palette.neutral100 }]}
            hitSlop={12}
          >
            {isPlaying ? (
              <Pause size={32} color={colors.primaryBackground} fill={colors.primaryBackground} />
            ) : (
              <Play size={32} color={colors.primaryBackground} fill={colors.primaryBackground} />
            )}
          </Pressable>

          {/* Skip Forward 30s */}
          <Pressable onPress={handleSkipForward} style={$skipButton} hitSlop={8}>
            <View style={themed($skipButtonContainer)}>
              <Text text="15" size="xs" weight="semiBold" style={themed($skipButtonText)} />
            </View>
            <RotateCw
              size={40}
              color={colors.palette.neutral100}
              style={$skipIcon}
              strokeWidth={1.5}
            />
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

const $dragHandle: ThemedStyle<ViewStyle> = (theme) => ({
  width: 36,
  height: 5,
  borderRadius: 3,
  backgroundColor: theme.colors.separator,
})

const $imageContainer: ThemedStyle<ViewStyle> = (theme) => ({
  alignItems: "center",
  justifyContent: "center",
  paddingHorizontal: theme.spacing.md,
  marginTop: theme.spacing.xxl,
  marginBottom: theme.spacing.lg,
  width: "100%",
})

const $image: ThemedStyle<ImageStyle> = (theme) => ({
  width: 240,
  height: 240,
  maxWidth: 300,
  borderRadius: 12,
  backgroundColor: theme.colors.palette.neutral100,
})

const $imagePlaceholder: ThemedStyle<ViewStyle> = (theme) => ({
  width: "100%",
  maxWidth: 300,
  aspectRatio: 1,
  borderRadius: 12,
  backgroundColor: theme.colors.palette.neutral200,
  alignItems: "center",
  justifyContent: "center",
})

const $placeholderText: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.textDim,
})

const $content: ViewStyle = {
  justifyContent: "space-between",
  paddingBottom: 32,
  alignSelf: "stretch",
}

const $titleSection: ViewStyle = {
  alignItems: "flex-start",
  width: "100%",
}

const $title: ThemedStyle<TextStyle> = (theme) => ({
  textAlign: "left",
  lineHeight: 24,
  color: theme.colors.palette.neutral100,
})

const $tourTitle: ThemedStyle<TextStyle> = (theme) => ({
  textAlign: "left",
  color: theme.colors.palette.neutral200,
})

const $progressSection: ViewStyle = {
  width: "100%",
}

const $progressBarContainer: ThemedStyle<ViewStyle> = () => ({
  width: "100%",
})

const $progressBar: ViewStyle = {
  height: 4,
  borderRadius: 2,
  overflow: "hidden",
}

const $progressFill: ViewStyle = {
  height: "100%",
  borderRadius: 1,
}

const $timeLabels: ViewStyle = {
  flexDirection: "row",
  justifyContent: "space-between",
  marginTop: 6,
}

const $timeText: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.palette.neutral100,
  height: 24,
})

const $controls: ThemedStyle<ViewStyle> = (theme) => ({
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "center",
  gap: 40,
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
  transform: [{ translateX: -16 }, { translateY: -28 }],
})

const $skipButtonText: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.palette.neutral100,
  fontSize: 11,
})

const $skipIcon: ViewStyle = {}

const $playButton: ViewStyle = {
  width: 64,
  height: 64,
  borderRadius: 32,
  alignItems: "center",
  justifyContent: "center",
}
