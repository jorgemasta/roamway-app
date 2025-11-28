import { useEffect } from "react"
import { View, type DimensionValue, type ViewStyle } from "react-native"
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  interpolate,
} from "react-native-reanimated"

import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"

interface SkeletonProps {
  width?: DimensionValue
  height?: DimensionValue
  borderRadius?: number
  style?: ViewStyle
}

export function Skeleton({ width, height, borderRadius = 0, style }: SkeletonProps) {
  const { themed } = useAppTheme()
  const shimmer = useSharedValue(0)

  useEffect(() => {
    shimmer.value = withRepeat(withTiming(1, { duration: 2500 }), -1, false)
  }, [shimmer])

  const animatedStyle = useAnimatedStyle(() => {
    const translateX = interpolate(shimmer.value, [0, 1], [-300, 300])
    return {
      transform: [{ translateX }],
    }
  })

  return (
    <View
      style={[
        themed($base),
        {
          width,
          height,
          borderRadius,
        },
        style,
      ]}
    >
      <Animated.View style={[themed($shimmer), animatedStyle]} />
    </View>
  )
}

const $base: ThemedStyle<ViewStyle> = (theme) => ({
  backgroundColor: theme.colors.palette.neutral200,
  position: "relative",
  overflow: "hidden",
})

const $shimmer: ThemedStyle<ViewStyle> = (theme) => ({
  backgroundColor: theme.colors.palette.neutral300,
  position: "absolute",
  width: "100%",
  height: "100%",
  opacity: 0.6,
  left: 0,
  top: 0,
})
