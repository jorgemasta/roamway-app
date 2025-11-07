import { FlatList, View, Pressable, type ViewStyle, type TextStyle } from "react-native"
import { useRouter } from "expo-router"
import { Heart, MapPin, Clock } from "lucide-react-native"

import { EmptyState } from "@/components/EmptyState"
import { Screen } from "@/components/Screen"
import { Text } from "@/components/Text"
import { TourCard } from "@/components/TourCard"
import { Tour } from "@/models/types"
import { useTourStore } from "@/stores/useTourStore"
import { useUserProgressStore } from "@/stores/useUserProgressStore"
import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"

/**
 * Favorites Screen - Shows user's favorited tours
 */
export default function FavoritesScreen() {
  const router = useRouter()
  const { theme, themed } = useAppTheme()
  const { colors, spacing } = theme
  const { tours, getCityById } = useTourStore()
  const isFavorite = useUserProgressStore((state) => state.isFavorite)

  // Get favorite tours
  const favoriteTours = tours.filter((tour) => isFavorite(tour.id))

  const renderTourItem = ({ item }: { item: Tour }) => {
    return <TourCard tour={item} variant="horizontal" />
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
