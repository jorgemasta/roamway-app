import { FlatList, View, Pressable, type ViewStyle, type TextStyle } from "react-native"
import { useRouter } from "expo-router"
import { ShoppingBag, MapPin, Clock, Lock } from "lucide-react-native"

import { useAppTheme } from "@/theme/context"
import { useTourStore } from "@/stores/useTourStore"
import { Tour } from "@/models/types"
import { Screen } from "@/components/Screen"
import { Text } from "@/components/Text"
import { EmptyState } from "@/components/EmptyState"
import type { ThemedStyle } from "@/theme/types"

/**
 * Purchased Screen - Shows user's purchased/premium tours
 */
export default function PurchasedScreen() {
  const router = useRouter()
  const { theme, themed } = useAppTheme()
  const { colors, spacing } = theme
  const { tours, getCityById } = useTourStore()

  // Filter only premium tours (these are the paid tours)
  // TODO: This should be replaced with actual purchased tours from user store
  // For now, showing all premium tours as an example
  const purchasedTours = tours.filter((tour) => tour.premium)

  const renderTourItem = ({ item }: { item: Tour }) => {
    const city = getCityById(item.cityId)

    return (
      <Pressable
        style={themed($tourCard)}
        onPress={() => router.push(`/(tabs)/(explore)/tour/${item.id}`)}
      >
        <View style={$tourInfo}>
          <View style={$tourHeader}>
            <Text text={item.title} weight="semibold" size="md" style={$tourTitle} />
            {city && (
              <View style={$cityBadge}>
                <MapPin size={14} color={colors.primary} />
                <Text text={city.name} size="sm" style={[$cityName, themed($primaryColor)]} />
              </View>
            )}
          </View>
          <View style={$tourMeta}>
            <View style={$metaItem}>
              <Clock size={14} color={colors.textDim} />
              <Text
                text={`${item.durationMin} min`}
                size="sm"
                style={[$metaText, themed($textDimColor)]}
              />
            </View>
            <View style={themed($premiumBadge)}>
              <Lock size={12} color={colors.primary} />
              <Text text="Purchased" size="xs" weight="semibold" style={[$premiumText, themed($primaryColor)]} />
            </View>
          </View>
        </View>
        <ShoppingBag size={20} color={colors.primary} />
      </Pressable>
    )
  }

  if (purchasedTours.length === 0) {
    return (
      <Screen preset="fixed">
        <View style={[themed($header), { padding: spacing.lg, borderBottomColor: colors.separator }]}>
          <Text text="Purchased" weight="bold" size="xxl" />
        </View>
        <EmptyState
          heading="No purchased tours"
          content="Premium tours you purchase will appear here. Start exploring to discover premium content!"
        />
      </Screen>
    )
  }

  return (
    <Screen preset="fixed">
      <View style={[themed($header), { padding: spacing.lg, borderBottomColor: colors.separator }]}>
        <Text text="Purchased" weight="bold" size="xxl" />
      </View>
      <FlatList
        data={purchasedTours}
        renderItem={renderTourItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[$listContent, { padding: spacing.lg }]}
        showsVerticalScrollIndicator={false}
      />
    </Screen>
  )
}

const $header: ThemedStyle<ViewStyle> = () => ({
  borderBottomWidth: 1,
})

const $listContent: ViewStyle = {
  paddingBottom: 20,
}

const $tourCard: ThemedStyle<ViewStyle> = (theme) => ({
  flexDirection: "row",
  alignItems: "center",
  justifyContent: "space-between",
  padding: 16,
  borderRadius: 16,
  marginBottom: 12,
  backgroundColor: theme.colors.palette.neutral100,
  shadowColor: theme.colors.palette.neutral800,
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.05,
  shadowRadius: 4,
  elevation: 2,
})

const $tourInfo: ViewStyle = {
  flex: 1,
}

const $tourHeader: ViewStyle = {
  marginBottom: 8,
}

const $tourTitle: TextStyle = {
  marginBottom: 4,
}

const $cityBadge: ViewStyle = {
  flexDirection: "row",
  alignItems: "center",
  marginTop: 4,
}

const $cityName: TextStyle = {
  marginLeft: 4,
}

const $tourMeta: ViewStyle = {
  flexDirection: "row",
  alignItems: "center",
}

const $metaItem: ViewStyle = {
  flexDirection: "row",
  alignItems: "center",
  marginRight: 16,
}

const $metaText: TextStyle = {
  marginLeft: 4,
}

const $premiumBadge: ThemedStyle<ViewStyle> = (theme) => ({
  flexDirection: "row",
  alignItems: "center",
  paddingHorizontal: 8,
  paddingVertical: 4,
  borderRadius: 6,
  backgroundColor: theme.colors.palette.primary50,
})

const $premiumText: TextStyle = {
  marginLeft: 4,
}

const $primaryColor: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.primary,
})

const $textDimColor: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.textDim,
})

