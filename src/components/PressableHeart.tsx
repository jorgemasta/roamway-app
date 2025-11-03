import { Pressable, type ViewStyle } from "react-native"
import { Heart } from "lucide-react-native"

import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"

interface PressableHeartProps {
  isFavorite: boolean
  onPress: (e: { stopPropagation: () => void }) => void
  style?: ViewStyle
  size?: number
}

export function PressableHeart({ isFavorite, onPress, style, size = 12 }: PressableHeartProps) {
  const { theme, themed } = useAppTheme()
  const { colors } = theme

  return (
    <Pressable onPress={onPress} style={[themed($favoriteButton), style]}>
      <Heart
        size={size}
        color={isFavorite ? "#EF4444" : colors.palette.neutral800}
        fill={isFavorite ? "#EF4444" : "none"}
        strokeWidth={2}
      />
    </Pressable>
  )
}

const $favoriteButton: ThemedStyle<ViewStyle> = (theme) => ({
  alignItems: "center",
  borderRadius: 16,
  elevation: 3,
  height: 24,
  justifyContent: "center",
  position: "absolute",
  right: 8,
  top: 8,
  width: 24,
  backgroundColor: `${theme.colors.palette.neutral100}E6`,
  shadowColor: theme.colors.palette.neutral800,
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.1,
  shadowRadius: 3,
})
