import { View, type ViewStyle } from "react-native"

import { Skeleton } from "@/components/Skeleton"
import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"

export function PoiCardSkeleton() {
  const { themed } = useAppTheme()

  return (
    <View style={themed($poiCard)}>
      <View style={$poiMain}>
        <View style={$verticalImageContainer}>
          <View style={themed($verticalImage)} />
        </View>
        <View style={$poiContent}>
          <View style={$poiTitleRow}>
            <Skeleton width="100%" height={16} borderRadius={4} style={themed($poiTitle)} />
          </View>
          <Skeleton width="90%" height={12} borderRadius={4} style={themed($poiRow)} />
          <Skeleton width="70%" height={12} borderRadius={4} />
        </View>
      </View>
    </View>
  )
}

const $poiCard: ThemedStyle<ViewStyle> = (theme) => ({
  borderRadius: 12,
  elevation: 1,
  marginBottom: 12,
  overflow: "hidden",
  backgroundColor: theme.colors.palette.neutral100,
  shadowColor: theme.colors.palette.neutral800,
  shadowOffset: { width: 0, height: 1 },
  shadowOpacity: 0.05,
  shadowRadius: 2,
})

const $poiMain: ViewStyle = {
  alignItems: "center",
  flexDirection: "row",
  padding: 16,
}

const $poiTitle: ThemedStyle<ViewStyle> = (theme) => ({
  marginBottom: theme.spacing.sm,
})

const $poiRow: ThemedStyle<ViewStyle> = (theme) => ({
  marginBottom: theme.spacing.sm,
})

const $verticalImageContainer: ViewStyle = {
  width: 80,
  height: 80,
  position: "relative",
}

const $verticalImage: ThemedStyle<ViewStyle> = (theme) => ({
  width: 80,
  height: 80,
  borderRadius: 12,
  backgroundColor: theme.colors.palette.neutral200,
})

const $poiContent: ViewStyle = {
  flex: 1,
  marginLeft: 12,
}

const $poiTitleRow: ViewStyle = {
  alignItems: "center",
  flexDirection: "row",
}
