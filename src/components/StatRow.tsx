import { type ReactElement } from "react"
import { View, type ViewStyle, type TextStyle, StyleProp } from "react-native"

import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"

import { Text } from "./Text"

interface StatRowProps {
  icon: ReactElement
  text: string
  numberOfLines?: number
  style?: StyleProp<ViewStyle>
}

export function StatRow({ icon, text, numberOfLines, style }: StatRowProps) {
  const { themed } = useAppTheme()

  return (
    <View style={[$statRow, style]}>
      <View style={themed($statIcon)}>{icon}</View>
      <View style={$statRowContent}>
        <Text
          text={text}
          weight="medium"
          size="sm"
          numberOfLines={numberOfLines}
          style={themed($statRowText)}
        />
      </View>
    </View>
  )
}

const $statRow: ViewStyle = {
  flexDirection: "row",
  alignItems: "center",
  gap: 12,
}

const $statIcon: ThemedStyle<ViewStyle> = (theme) => ({
  padding: 8,
  // backgroundColor: theme.colors.palette.neutral100,
  borderRadius: 8,
  borderWidth: 1,
  borderColor: theme.colors.palette.neutral400,
  shadowColor: theme.colors.palette.neutral800,
})

const $statRowContent: ViewStyle = {
  flex: 1,
}

const $statRowText: ThemedStyle<TextStyle> = (theme) => ({
  // color: undefined, // Use default text color
  color: theme.colors.text,
})
