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
    const city = getCityById(item.cityId)

    return <TourCard tour={item} variant="horizontal" />
    return (
      <Pressable
        style={themed($tourCard)}
        onPress={() => router.push(`/(tabs)/(explore)/tour/${item.id}`)}
      >
        <View style={$tourInfo}>
          <View style={$tourHeader}>
            <Text text={item.title} weight="semiBold" size="md" style={$tourTitle} />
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
            {item.premium && (
              <View style={themed($premiumBadge)}>
                <Text tx="favoritesScreen:premium" size="xs" weight="semiBold" style={themed($primaryColor)} />
              </View>
            )}
          </View>
        </View>
        <Heart size={20} color={colors.primary} fill={colors.primary} />
      </Pressable>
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

const $tourCard: ThemedStyle<ViewStyle> = (theme) => ({
  alignItems: "center",
  borderRadius: 16,
  elevation: 2,
  flexDirection: "row",
  justifyContent: "space-between",
  marginBottom: 12,
  padding: 16,
  backgroundColor: theme.colors.palette.neutral100,
  shadowColor: theme.colors.palette.neutral800,
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.05,
  shadowRadius: 4,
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
  alignItems: "center",
  flexDirection: "row",
  marginTop: 4,
}

const $cityName: TextStyle = {
  marginLeft: 4,
}

const $tourMeta: ViewStyle = {
  alignItems: "center",
  flexDirection: "row",
}

const $metaItem: ViewStyle = {
  alignItems: "center",
  flexDirection: "row",
  marginRight: 16,
}

const $metaText: TextStyle = {
  marginLeft: 4,
}

const $premiumBadge: ThemedStyle<ViewStyle> = (theme) => ({
  borderRadius: 6,
  paddingHorizontal: 8,
  paddingVertical: 4,
  backgroundColor: theme.colors.palette.neutral200,
})

const $primaryColor: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.primary,
})

const $textDimColor: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.textDim,
})
