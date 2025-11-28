import { View, type ViewStyle } from "react-native"

import { Skeleton } from "@/components/Skeleton"
import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"

const TOUR_CARD_WIDTH = 240

type TourCardSkeletonVariant = "horizontal" | "vertical"

interface TourCardSkeletonProps {
  variant?: TourCardSkeletonVariant
}

export function TourCardSkeleton({ variant = "vertical" }: TourCardSkeletonProps) {
  const { themed } = useAppTheme()

  if (variant === "horizontal") {
    return (
      <View style={themed($verticalContainer)}>
        <View style={$verticalImageContainer}>
          <View style={themed($verticalImage)} />
        </View>
        <View style={$verticalContent}>
          <Skeleton width="100%" height={18} borderRadius={4} style={{ marginBottom: 4 }} />
          <Skeleton width="80%" height={18} borderRadius={4} style={{ marginBottom: 4 }} />
          <Skeleton width={60} height={12} borderRadius={4} style={{ marginBottom: 8 }} />
          <View style={$starRating}>
            <Skeleton width={80} height={14} borderRadius={4} />
          </View>
        </View>
      </View>
    )
  }

  return (
    <View
      style={[
        themed($container),
        {
          width: TOUR_CARD_WIDTH,
        },
      ]}
    >
      <View style={$imageContainer}>
        <View style={themed($image)} />
      </View>
      <View style={$content}>
        <Skeleton width="100%" height={18} borderRadius={4} style={{ marginBottom: 4 }} />
        <Skeleton width="90%" height={18} borderRadius={4} style={{ marginBottom: 4 }} />
        <Skeleton width="70%" height={18} borderRadius={4} style={{ marginBottom: 8 }} />
        <View style={$starRating}>
          <Skeleton width={80} height={14} borderRadius={4} />
        </View>
      </View>
    </View>
  )
}

const $container: ThemedStyle<ViewStyle> = (theme) => ({
  borderRadius: 16,
  borderWidth: 1,
  elevation: 4,
  marginRight: 8,
  overflow: "hidden",
  backgroundColor: theme.colors.palette.neutral100,
  borderColor: theme.colors.border,
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.05,
  shadowRadius: 8,
})

const $imageContainer: ViewStyle = {
  height: 140,
  position: "relative",
  width: "100%",
}

const $image: ThemedStyle<ViewStyle> = (theme) => ({
  height: 140,
  width: "100%",
  borderTopLeftRadius: 16,
  borderTopRightRadius: 16,
  backgroundColor: theme.colors.palette.neutral200,
})

const $content: ViewStyle = {
  padding: 12,
}

const $starRating: ViewStyle = {
  marginTop: 8,
}

// Horizontal layout styles
const $verticalContainer: ThemedStyle<ViewStyle> = (theme) => ({
  borderRadius: 16,
  elevation: 2,
  marginBottom: 12,
  padding: 16,
  backgroundColor: theme.colors.palette.neutral100,
  shadowColor: theme.colors.palette.neutral800,
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.05,
  shadowRadius: 4,
  flexDirection: "row",
  gap: 12,
})

const $verticalImageContainer: ViewStyle = {
  width: 96,
  height: 96,
  position: "relative",
}

const $verticalImage: ThemedStyle<ViewStyle> = (theme) => ({
  width: 96,
  height: 96,
  borderRadius: 12,
  backgroundColor: theme.colors.palette.neutral200,
})

const $verticalContent: ViewStyle = {
  flex: 1,
}
