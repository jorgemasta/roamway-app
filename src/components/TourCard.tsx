import { Pressable, View, type ViewStyle, type TextStyle, type ImageStyle } from "react-native"
import { useRouter } from "expo-router"

import type { TourWithTranslation } from "@/services/supabase/queries"
import { useUserProgressStore } from "@/stores/useUserProgressStore"
import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"
import { useTourBasePath, type BasePathTabs } from "@/utils/useTourBasePath"

import { AutoImage } from "./AutoImage"
import { PressableHeart } from "./PressableHeart"
import { StarRating } from "./StarRating"
import { Text } from "./Text"

const TOUR_CARD_WIDTH = 240

type TourCardVariant = "horizontal" | "vertical"

interface TourCardProps {
  tour: TourWithTranslation
  variant?: TourCardVariant
  basePath?: BasePathTabs
}

const formatDuration = (minutes: number): string => {
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  if (hours > 0) {
    return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`
  }
  return `${mins} minutes`
}

export function TourCard({
  tour,
  variant = "vertical",
  basePath: overrideBasePath,
}: TourCardProps) {
  const router = useRouter()
  const { theme, themed } = useAppTheme()
  const { colors } = theme
  const contextBasePath = useTourBasePath()
  // Use provided basePath or detect from context
  const basePath = overrideBasePath || contextBasePath

  const isFavorite = useUserProgressStore((state) => state.isFavorite(tour.id))
  const toggleFavorite = useUserProgressStore((state) => state.toggleFavorite)
  const getVisitedCount = useUserProgressStore((state) => state.getVisitedCount)

  const handleFavoritePress = (e: { stopPropagation: () => void }) => {
    e.stopPropagation()
    toggleFavorite(tour.id)
  }

  const visitedCount = getVisitedCount(tour.id)
  // Note: totalPois would need to be passed as prop or fetched separately
  const totalPois = 0 // TODO: fetch from POIs query
  const progress = totalPois > 0 ? (visitedCount / totalPois) * 100 : 0

  const coverImage = tour.images?.[0] || null

  if (variant === "horizontal") {
    return (
      <Pressable
        onPress={() => router.push(`${basePath}/tour/${tour.id}`)}
        style={themed($verticalContainer)}
      >
        <View style={$verticalImageContainer}>
          {coverImage && <AutoImage source={{ uri: coverImage }} style={$verticalImage} />}
          <PressableHeart isFavorite={isFavorite} onPress={handleFavoritePress} />
        </View>
        <View style={$verticalContent}>
          <Text
            text={tour.name}
            weight="semiBold"
            size="sm"
            style={themed($tourName)}
            numberOfLines={3}
          />
          {/* TODO: Add duration when available in schema */}
          <Text text={tour.language.toUpperCase()} size="xxs" style={$durationText} />
          <StarRating rating={tour.rating} reviewCount={tour.rating_count} style={$starRating} />

          {progress > 0 && totalPois > 0 && (
            <View style={$progressContainer}>
              <View style={themed($progressBar)}>
                <View
                  style={[
                    $progressFill,
                    { width: `${progress}%`, backgroundColor: colors.primary },
                  ]}
                />
              </View>
              <Text
                text={`${visitedCount}/${totalPois}`}
                size="xs"
                weight="semiBold"
                style={[$progressText, themed($primaryColor)]}
              />
            </View>
          )}
        </View>
      </Pressable>
    )
  }

  return (
    <Pressable
      onPress={() => router.push(`${basePath}/tour/${tour.id}`)}
      style={[
        themed($container),
        {
          width: TOUR_CARD_WIDTH,
        },
      ]}
    >
      <View style={$imageContainer}>
        {coverImage && (
          <AutoImage
            source={{ uri: coverImage }}
            maxWidth={TOUR_CARD_WIDTH}
            maxHeight={140}
            style={$image}
          />
        )}
        <PressableHeart isFavorite={isFavorite} onPress={handleFavoritePress} />
      </View>
      <View style={$content}>
        <Text
          text={tour.name}
          weight="semiBold"
          size="sm"
          style={themed($tourName)}
          numberOfLines={3}
        />
        {/* TODO: Add duration when available in schema */}
        {/*         <Text text={formatDuration(tour.durationMin)} size="xxs" style={$durationText} />
         */}
        <StarRating rating={tour.rating} reviewCount={tour.rating_count} style={$starRating} />
      </View>
    </Pressable>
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

const $image: ImageStyle = {
  height: 140,
  width: "100%",
  borderTopLeftRadius: 16,
  borderTopRightRadius: 16,
}

const $content: ViewStyle = {
  padding: 12,
}

const $tourName: ThemedStyle<TextStyle> = (theme) => ({
  lineHeight: 22,
  color: theme.colors.text,
})

const $starRating: ViewStyle = {
  marginTop: 8,
}

const $durationText: TextStyle = {
  marginLeft: 2,
}

// Vertical layout styles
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

const $verticalImage: ImageStyle = {
  width: "100%",
  height: "100%",
  backgroundColor: "#E5E5E5",
  borderRadius: 12,
}

const $verticalContent: ViewStyle = {
  flex: 1,
}

const $progressContainer: ViewStyle = {
  alignItems: "center",
  flexDirection: "row",
}

const $progressBar: ThemedStyle<ViewStyle> = (theme) => ({
  borderRadius: 3,
  flex: 1,
  height: 6,
  overflow: "hidden",
  backgroundColor: theme.colors.palette.neutral200,
})

const $progressFill: ViewStyle = {
  borderRadius: 3,
  height: "100%",
}

const $progressText: TextStyle = {
  marginLeft: 12,
}

const $primaryColor: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.primary,
})
