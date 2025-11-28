import { FlatList, View, type ViewStyle } from "react-native"

import { EmptyState } from "@/components/EmptyState"
import { Screen } from "@/components/Screen"
import { Text } from "@/components/Text"
import { TourCard } from "@/components/TourCard"
import { TourCardSkeleton } from "@/components/TourCard.skeleton"
import type { Tables } from "@/services/supabase/db.types"
import { useTours } from "@/services/supabase/queries"
import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"

/**
 * Premium Screen - Shows premium/subscription-based tours
 */
export default function PremiumScreen() {
  const { theme, themed } = useAppTheme()
  const { colors, spacing } = theme
  const { data: tours = [], isLoading } = useTours()

  // Filter tours that require subscription
  const premiumTours = tours.filter((tour) => tour.requires_subscription)

  const renderTourItem = ({ item }: { item: Tables<"tours"> }) => {
    return <TourCard tour={item} variant="horizontal" />
  }

  if (isLoading) {
    return (
      <Screen preset="fixed">
        <View
          style={[themed($header), { padding: spacing.lg, borderBottomColor: colors.separator }]}
        >
          <Text tx="purchasedScreen:title" weight="bold" size="xxl" />
        </View>
        <FlatList
          data={Array.from({ length: 5 })}
          keyExtractor={(_, index) => `skeleton-premium-${index}`}
          renderItem={() => <TourCardSkeleton variant="horizontal" />}
          contentContainerStyle={[$listContent, { padding: spacing.md }]}
          showsVerticalScrollIndicator={false}
        />
      </Screen>
    )
  }

  if (premiumTours.length === 0) {
    return (
      <Screen preset="fixed">
        <View
          style={[themed($header), { padding: spacing.lg, borderBottomColor: colors.separator }]}
        >
          <Text tx="purchasedScreen:title" weight="bold" size="xxl" />
        </View>
        <EmptyState
          headingTx="purchasedScreen:noPremium"
          contentTx="purchasedScreen:emptyState"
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
        data={premiumTours}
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
