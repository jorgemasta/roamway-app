import { View, type ViewStyle } from "react-native"

import { Skeleton } from "@/components/Skeleton"
import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"

const CITY_CARD_WIDTH = 180
const CITY_CARD_HEIGHT = 240

export function CityCardSkeleton() {
  const { themed } = useAppTheme()

  return (
    <View
      style={[
        themed($container),
        {
          width: CITY_CARD_WIDTH,
          height: CITY_CARD_HEIGHT,
        },
      ]}
    >
      <View style={themed($imageContainer)}>
        <View style={themed($labelContainer)}>
          <Skeleton width={80} height={24} borderRadius={4} />
        </View>
      </View>
    </View>
  )
}

const $container: ThemedStyle<ViewStyle> = (theme) => ({
  borderRadius: 16,
  elevation: 4,
  marginRight: 8,
  overflow: "hidden",
  shadowColor: theme.colors.palette.neutral800,
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.1,
  shadowRadius: 8,
})

const $imageContainer: ThemedStyle<ViewStyle> = (theme) => ({
  height: "100%",
  width: "100%",
  position: "relative",
  backgroundColor: theme.colors.palette.neutral100,
})

const $labelContainer: ThemedStyle<ViewStyle> = () => ({
  borderBottomLeftRadius: 0,
  borderRadius: 4,
  left: 12,
  paddingHorizontal: 8,
  paddingVertical: 6,
  position: "absolute",
  top: 12,
})
