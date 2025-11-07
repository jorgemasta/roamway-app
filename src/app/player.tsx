import { View, Pressable, ViewStyle, TextStyle, ImageStyle } from "react-native"
import { RotateCcw, RotateCw } from "lucide-react-native"
import TrackPlayer, { useProgress, useActiveTrack } from "react-native-track-player"

import { AutoImage } from "@/components/AutoImage"
import { PlayPauseButton } from "@/components/PlayPauseButton"
import { Progress } from "@/components/Progress"
import { Screen } from "@/components/Screen"
import { Text } from "@/components/Text"
import { audioPlayer } from "@/services/audioPlayer"
import { useTourStore } from "@/stores/useTourStore"
import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"

/**
 * Full-Screen Player Modal
 * Spotify/YouTube Music style player that slides up from bottom
 */
export default function PlayerScreen() {
  const { theme, themed } = useAppTheme()
  const { colors, spacing } = theme

  // Use TrackPlayer hooks for playback state (best practice per docs)
  const activeTrack = useActiveTrack()
  const { duration } = useProgress()

  const durationSec = duration

  // Get current POI ID from active track (track IDs match POI IDs)
  const currentPoiId = activeTrack?.id as string | undefined

  const getPoiById = useTourStore((state) => state.getPoiById)
  const getTourById = useTourStore((state) => state.getTourById)

  // Derive POI and Tour from active track
  const poi = currentPoiId ? getPoiById(currentPoiId) : null
  const tour = poi ? getTourById(poi.tourId) : null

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

  // Don't render if no track data (hooks will populate quickly)
  if (!activeTrack || !poi || !tour) {
    return null
  }

  return (
    <Screen
      preset="fixed"
      safeAreaEdges={["bottom"]}
      backgroundColor={colors.palette.secondary900}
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
            <AutoImage source={{ uri: poi.imageUrl }} style={themed($image)} resizeMode="cover" />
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
            style={themed($title)}
          />
          <Text text={tour.title} size="sm" numberOfLines={1} style={themed($tourTitle)} />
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
              <Text text="15" size="xs" weight="semiBold" style={themed($skipButtonText)} />
            </View>
            <RotateCcw
              size={50}
              color={colors.palette.neutral100}
              style={$skipIcon}
              strokeWidth={1.5}
            />
          </Pressable>

          {/* Play/Pause */}
          <PlayPauseButton
            onPress={handleTogglePlayback}
            size={40}
            playColor={colors.palette.secondary900}
            pauseColor={colors.palette.secondary900}
            buttonStyle={[$playButton, { backgroundColor: colors.palette.neutral100 }]}
            iconContainerStyle={$iconContainer}
            hitSlop={12}
          />

          {/* Skip Forward 15s */}
          <Pressable onPress={handleSkipForward} style={$skipButton} hitSlop={8}>
            <View style={themed($skipButtonContainer)}>
              <Text text="15" size="xs" weight="semiBold" style={themed($skipButtonText)} />
            </View>
            <RotateCw
              size={50}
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
  width: "100%",
  height: "auto",
  maxHeight: "100%",
  aspectRatio: 1,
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
  paddingTop: 16,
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

const $skipButtonText: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.palette.neutral100,
})

const $skipIcon: ViewStyle = {}

const $playButton: ViewStyle = {
  width: 80,
  height: 80,
  borderRadius: 40,
  alignItems: "center",
  justifyContent: "center",
}

const $iconContainer: ViewStyle = {
  width: 40,
  height: 40,
}
