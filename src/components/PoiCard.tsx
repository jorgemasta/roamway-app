import { Pressable, View, type ViewStyle, type TextStyle, ImageStyle } from "react-native"

import { Text } from "@/components/Text"
import type { POIWithTranslation } from "@/services/supabase/queries"
import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"

import { AutoImage } from "./AutoImage"

interface PoiCardProps {
  poi: POIWithTranslation
  index: number
  onPress: (poi: POIWithTranslation) => void
}

export function PoiCard({ poi, index, onPress }: PoiCardProps) {
  const { themed } = useAppTheme()

  return (
    <View style={themed($poiCard)}>
      <Pressable style={$poiMain} onPress={() => onPress(poi)}>
        <View style={$verticalImageContainer}>
          {poi.image_url && <AutoImage source={{ uri: poi.image_url }} style={$verticalImage} />}
          <View style={themed($poiNumber)}>
            <Text text={String(index + 1)} size="xs" weight="semiBold" />
          </View>
        </View>
        <View style={$poiContent}>
          <View style={$poiTitleRow}>
            <Text
              text={poi.title ?? ""}
              weight="medium"
              size="md"
              numberOfLines={2}
              style={$poiTitle}
            />
          </View>

          {poi.summary && (
            <Text
              text={poi.summary}
              size="sm"
              numberOfLines={2}
              style={[$poiSummary, themed($textDimColor)]}
            />
          )}
        </View>
      </Pressable>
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

const $verticalImageContainer: ViewStyle = {
  width: 80,
  height: 80,
}
const $verticalImage: ImageStyle = {
  width: "100%",
  height: "100%",
  backgroundColor: "#E5E5E5",
  borderRadius: 12,
}

const $poiNumber: ThemedStyle<ViewStyle> = (theme) => ({
  alignItems: "center",
  borderRadius: 8,
  height: 24,
  justifyContent: "center",
  width: 24,
  backgroundColor: theme.colors.palette.primary50,
  position: "absolute",
  top: 8,
  left: 8,
})

const $poiContent: ViewStyle = {
  flex: 1,
  marginLeft: 12,
}

const $poiTitleRow: ViewStyle = {
  alignItems: "center",
  flexDirection: "row",
  marginBottom: 6,
}

const $poiTitle: TextStyle = {
  flex: 1,
}

const $poiSummary: TextStyle = {
  marginBottom: 6,
}

const $lockBadge: ThemedStyle<ViewStyle> = (theme) => ({
  borderRadius: 6,
  marginLeft: 8,
  padding: 4,
  backgroundColor: theme.colors.palette.primary100,
})

const $textDimColor: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.textDim,
})
