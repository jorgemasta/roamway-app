import { FlatList, View, type ViewStyle, type TextStyle } from "react-native"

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
  const { theme, themed } = useAppTheme()
  const { colors, spacing } = theme
  const { tours } = useTourStore()

  // Filter only premium tours (these are the paid tours)
  // TODO: This should be replaced with actual purchased tours from user store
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
          <Text tx="purchasedScreen:title" weight="bold" size="xxl" />
        </View>
        <EmptyState
          headingTx="favoritesScreen:noFavorites"
          contentTx="favoritesScreen:emptyState"
          style={themed($emptyState)}
          preset="noButton"
        />
      </Screen>
    )
  }

  return (
    <Screen preset="fixed">
      <View style={[themed($header), { padding: spacing.md, borderBottomColor: colors.separator }]}>
        <Text tx="purchasedScreen:title" weight="bold" size="xl" />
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

const $emptyState: ThemedStyle<ViewStyle> = (theme) => ({
  paddingHorizontal: theme.spacing.md,
  paddingTop: theme.spacing.xxl,
})
