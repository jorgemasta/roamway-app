import { useCallback } from "react"
import { Dimensions, StyleProp, View, ViewStyle, TextStyle } from "react-native"
import Slider from "@react-native-community/slider"
import { useProgress } from "react-native-track-player"

import { audioPlayer } from "@/services/audioPlayer"
import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"

import { Text } from "./Text"

interface ProgressProps {
  /**
   * Whether this is a live stream
   */
  live?: boolean
  /**
   * Custom style for the container
   */
  style?: StyleProp<ViewStyle>
}

/**
 * Progress slider component with time labels and seek functionality
 */
export function Progress(props: ProgressProps) {
  const { live = false, style } = props
  const { theme, themed } = useAppTheme()
  const { spacing } = theme
  const { position, duration } = useProgress()

  // This is a workaround since the slider component only takes absolute widths
  const progressBarWidth = Dimensions.get("window").width - spacing.md * 2 + 6

  const handleSeek = useCallback(async (value: number) => {
    await audioPlayer.seekTo(value)
  }, [])

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const formatRemainingTime = (seconds: number) => {
    const remaining = duration - seconds
    const mins = Math.floor(remaining / 60)
    const secs = Math.floor(remaining % 60)
    return `-${mins}:${secs.toString().padStart(2, "0")}`
  }

  if (live || duration === Infinity) {
    return (
      <View style={[themed($container), style]}>
        <Text text="Live Stream" size="md" weight="semiBold" style={$liveText} />
      </View>
    )
  }

  return (
    <View style={[themed($container), style]}>
      <Slider
        tapToSeek
        style={[$slider, { width: progressBarWidth }]}
        value={position}
        minimumValue={0}
        maximumValue={duration}
        thumbTintColor="#FFFFFF"
        minimumTrackTintColor="#FFFFFF"
        maximumTrackTintColor="rgba(255,255,255,0.3)"
        onSlidingComplete={handleSeek}
      />
      <View style={$labelContainer}>
        <Text text={formatTime(position)} size="xxs" style={$labelText} />
        <View style={{ flex: 1 }} />
        <Text text={formatRemainingTime(position)} size="xxs" style={$labelText} />
      </View>
    </View>
  )
}

const $container: ThemedStyle<ViewStyle> = () => ({
  width: "100%",
  alignItems: "center",
  justifyContent: "center",
})

const $slider: ViewStyle = {
  height: 32,
}

const $labelContainer: ViewStyle = {
  flexDirection: "row",
  width: "100%",
}

const $liveText: TextStyle = {
  color: "#FFFFFF", // Force white on dark background
}

const $labelText: TextStyle = {
  color: "#FFFFFF", // Force white on dark background
}
