import { useMemo } from "react"
import { FlatList, View, type ViewStyle } from "react-native"

import { EmptyState } from "@/components/EmptyState"
import { Screen } from "@/components/Screen"
import { Text } from "@/components/Text"
import { TourCard } from "@/components/TourCard"
import { TourCardSkeleton } from "@/components/TourCard.skeleton"
import type { TourWithTranslation } from "@/services/supabase/queries"
import { useTours } from "@/services/supabase/queries"
import { useUserProgressStore } from "@/stores/useUserProgressStore"
import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"

/**
 * Favorites Screen - Shows user's favorited tours
 */
export default function FavoritesScreen() {
  const { theme, themed } = useAppTheme()
  const { colors, spacing } = theme
  const { data: tours = [], isLoading } = useTours()
  const favoriteTourIds = useUserProgressStore((state) => state.progress.favoriteTourIds || [])

  // Get favorite tours - recomputes when favoriteTourIds changes
  const favoriteTours = useMemo(() => {
    const favoriteSet = new Set(favoriteTourIds)
    return tours.filter((tour) => favoriteSet.has(tour.id))
  }, [tours, favoriteTourIds])

  const renderTourItem = ({ item }: { item: TourWithTranslation }) => {
    return <TourCard tour={item} variant="horizontal" />
  }

  if (isLoading) {
    return (
      <Screen preset="fixed">
        <View
          style={[themed($header), { padding: spacing.lg, borderBottomColor: colors.separator }]}
        >
          <Text tx="favoritesScreen:title" weight="bold" size="xxl" />
        </View>
        <FlatList
          data={Array.from({ length: 5 })}
          keyExtractor={(_, index) => `skeleton-favorite-${index}`}
          renderItem={() => <TourCardSkeleton variant="horizontal" />}
          contentContainerStyle={[$listContent, { padding: spacing.md }]}
          showsVerticalScrollIndicator={false}
        />
      </Screen>
    )
  }

  if (favoriteTours.length === 0) {
    return (
      <Screen preset="fixed">
        <View
          style={[themed($header), { padding: spacing.lg, borderBottomColor: colors.separator }]}
        >
          <Text tx="favoritesScreen:title" weight="bold" size="xxl" />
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
        <Text tx="favoritesScreen:title" weight="bold" size="xl" />
      </View>
      <FlatList
        data={favoriteTours}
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
