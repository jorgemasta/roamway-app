import { useEffect, useRef } from "react"
import { Animated, Pressable, PressableProps, StyleProp, View, ViewStyle } from "react-native"
import { Play, Pause } from "lucide-react-native"
import { State, usePlaybackState } from "react-native-track-player"

import { useAppTheme } from "@/theme/context"

interface PlayPauseButtonProps extends Omit<PressableProps, "onPress"> {
  /**
   * Callback when the button is pressed
   */
  onPress: () => void | Promise<void>
  /**
   * Size of the icons (default: 24)
   */
  size?: number
  /**
   * Color for the play icon (default: theme primary color)
   */
  playColor?: string
  /**
   * Color for the pause icon (default: theme textDim color)
   */
  pauseColor?: string
  /**
   * Whether to show a circular button background (default: false)
   */
  showButtonBackground?: boolean
  /**
   * Custom style for the button wrapper
   */
  buttonStyle?: StyleProp<ViewStyle>
  /**
   * Custom style for the icon container
   */
  iconContainerStyle?: StyleProp<ViewStyle>
}

/**
 * Play/Pause button with elegant spring animation transition
 */
export function PlayPauseButton(props: PlayPauseButtonProps) {
  const {
    onPress,
    size = 24,
    playColor,
    pauseColor,
    showButtonBackground = false,
    buttonStyle,
    iconContainerStyle,
    hitSlop = { top: 10, bottom: 10, left: 10, right: 10 },
    ...rest
  } = props

  const { theme, themed } = useAppTheme()
  const { colors } = theme

  // Use TrackPlayer hook for playback state
  const playbackState = usePlaybackState()
  const state =
    typeof playbackState === "object" && playbackState !== null && "state" in playbackState
      ? playbackState.state
      : playbackState
  const isPlaying = state === State.Playing

  // Animation for play/pause icon transition
  const iconScale = useRef(new Animated.Value(1)).current
  const pauseOpacity = useRef(new Animated.Value(isPlaying ? 1 : 0)).current
  const playOpacity = useRef(new Animated.Value(isPlaying ? 0 : 1)).current
  const isFirstRender = useRef(true)

  // Animate icon transition when playback state changes
  useEffect(() => {
    // Skip animation on first render
    if (isFirstRender.current) {
      isFirstRender.current = false
      return
    }

    // Reset and animate with spring physics for a natural, elegant bounce
    iconScale.setValue(0.85)

    Animated.parallel([
      Animated.spring(iconScale, {
        toValue: 1,
        tension: 300,
        friction: 20,
        useNativeDriver: true,
      }),
      Animated.timing(pauseOpacity, {
        toValue: isPlaying ? 1 : 0,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(playOpacity, {
        toValue: isPlaying ? 0 : 1,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start()
  }, [isPlaying, iconScale, pauseOpacity, playOpacity])

  // Use provided colors or fall back to theme defaults
  const finalPlayColor = playColor ?? colors.primary
  const finalPauseColor = pauseColor ?? colors.textDim

  return (
    <Pressable onPress={onPress} hitSlop={hitSlop} style={buttonStyle} {...rest}>
      <View style={[$iconContainer, iconContainerStyle]}>
        <Animated.View
          style={[
            $iconWrapper,
            {
              transform: [{ scale: iconScale }],
              opacity: pauseOpacity,
            },
          ]}
          pointerEvents="none"
        >
          <Pause size={size} color={finalPauseColor} fill={finalPauseColor} />
        </Animated.View>
        <Animated.View
          style={[
            $iconWrapper,
            {
              transform: [{ scale: iconScale }],
              opacity: playOpacity,
            },
          ]}
          pointerEvents="none"
        >
          <Play size={size} color={finalPlayColor} fill={finalPlayColor} />
        </Animated.View>
      </View>
    </Pressable>
  )
}

const $iconContainer: ViewStyle = {
  position: "relative",
  alignItems: "center",
  justifyContent: "center",
}

const $iconWrapper: ViewStyle = {
  position: "absolute",
  alignItems: "center",
  justifyContent: "center",
}

