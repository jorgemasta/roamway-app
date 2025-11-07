import { Pressable, View, type ViewStyle, type TextStyle } from "react-native"
import { Clock, CheckCircle, Circle, Lock, MapPin } from "lucide-react-native"

import { Text } from "@/components/Text"
import { POI } from "@/models/types"
import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"

interface PoiCardProps {
  poi: POI
  index: number
  isPremium: boolean
  isVisited: boolean
  onPress: (poi: POI) => void
  onToggleVisited: (poi: POI) => void
  onOpenDirections: (poi: POI) => void
}

export function PoiCard({
  poi,
  index,
  isPremium,
  isVisited,
  onPress,
  onToggleVisited,
  onOpenDirections,
}: PoiCardProps) {
  const { theme, themed } = useAppTheme()
  const { colors } = theme
  const minutes = Math.floor(poi.durationSec / 60)
  const seconds = poi.durationSec % 60

  return (
    <View style={themed($poiCard)}>
      <Pressable style={$poiMain} onPress={() => onPress(poi)}>
        <View style={$poiLeft}>
          <View style={themed($poiNumber)}>
            <Text
              text={String(index + 1)}
              size="sm"
              weight="semiBold"
              style={themed($primaryColor)}
            />
          </View>

          <View style={$poiContent}>
            <View style={$poiTitleRow}>
              <Text
                text={poi.title}
                weight="medium"
                size="md"
                numberOfLines={2}
                style={$poiTitle}
              />
              {isPremium && (
                <View style={themed($lockBadge)}>
                  <Lock size={14} color={colors.primary} />
                </View>
              )}
            </View>

            <View style={$poiMeta}>
              <Clock size={14} color={colors.textDim} />
              <Text
                text={`${minutes}:${seconds.toString().padStart(2, "0")}`}
                size="sm"
                style={[$poiDuration, themed($textDimColor)]}
              />

              {poi.latitude && poi.longitude && (
                <Pressable style={themed($mapButton)} onPress={() => onOpenDirections(poi)}>
                  <MapPin size={14} color={colors.primary} />
                  <Text
                    tx="tourDetailScreen:directions"
                    size="xs"
                    weight="medium"
                    style={[$mapButtonText, themed($primaryColor)]}
                  />
                </Pressable>
              )}
            </View>
          </View>
        </View>

        <Pressable
          style={$checkButton}
          onPress={() => onToggleVisited(poi)}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          {isVisited ? (
            <CheckCircle size={24} color="#10B981" />
          ) : (
            <Circle size={24} color={colors.textDim} />
          )}
        </Pressable>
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

const $poiLeft: ViewStyle = {
  alignItems: "center",
  flexDirection: "row",
  flex: 1,
}

const $poiNumber: ThemedStyle<ViewStyle> = (theme) => ({
  alignItems: "center",
  borderRadius: 16,
  height: 32,
  justifyContent: "center",
  width: 32,
  backgroundColor: theme.colors.palette.primary50,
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

const $lockBadge: ThemedStyle<ViewStyle> = (theme) => ({
  borderRadius: 6,
  marginLeft: 8,
  padding: 4,
  backgroundColor: theme.colors.palette.primary100,
})

const $poiMeta: ViewStyle = {
  alignItems: "center",
  flexDirection: "row",
}

const $poiDuration: TextStyle = {
  marginLeft: 6,
}

const $mapButton: ThemedStyle<ViewStyle> = (theme) => ({
  alignItems: "center",
  borderRadius: 6,
  flexDirection: "row",
  marginLeft: 12,
  paddingHorizontal: 8,
  paddingVertical: 4,
  backgroundColor: theme.colors.palette.primary50,
})

const $mapButtonText: TextStyle = {
  marginLeft: 4,
}

const $checkButton: ViewStyle = {
  padding: 8,
}

const $primaryColor: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.primary,
})

const $textDimColor: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.textDim,
})

