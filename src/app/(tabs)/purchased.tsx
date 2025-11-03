import { FlatList, View, Pressable, type ViewStyle, type TextStyle } from "react-native"
import { useRouter } from "expo-router"
import { ShoppingBag, MapPin, Clock, Lock } from "lucide-react-native"

import { EmptyState } from "@/components/EmptyState"
import { Screen } from "@/components/Screen"
import { Text } from "@/components/Text"
import { TourCard } from "@/components/TourCard"
import { Tour } from "@/models/types"
import { useTourStore } from "@/stores/useTourStore"
import { useAppTheme } from "@/theme/context"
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
  const purchasedTours = tours.filter((tour) => tour.purchased)

  const renderTourItem = ({ item }: { item: Tour }) => {
    return <TourCard tour={item} variant="horizontal" />
  }

  if (purchasedTours.length === 0) {
    return (
      <Screen preset="fixed">
        <View
          style={[themed($header), { padding: spacing.lg, borderBottomColor: colors.separator }]}
        >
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
      <View style={[themed($header), { padding: spacing.md, borderBottomColor: colors.separator }]}>
        <Text text="Purchased" weight="bold" size="xl" />
      </View>
      <FlatList
        data={purchasedTours}
        renderItem={renderTourItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[$listContent, { padding: spacing.md }]}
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
