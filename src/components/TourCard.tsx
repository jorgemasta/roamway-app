import { Pressable, View, type ViewStyle, type TextStyle, type ImageStyle } from "react-native"
import { useRouter } from "expo-router"

import { Tour } from "@/models/types"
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
  tour: Tour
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
  const totalPois = tour.defaultPoiOrder.length
  const progress = totalPois > 0 ? (visitedCount / totalPois) * 100 : 0

  if (variant === "horizontal") {
    return (
      <Pressable
        onPress={() => router.push(`${basePath}/tour/${tour.id}`)}
        style={themed($verticalContainer)}
      >
        <View style={$verticalImageContainer}>
          {tour.coverUrl && <AutoImage source={{ uri: tour.coverUrl }} style={$verticalImage} />}
          <PressableHeart isFavorite={isFavorite} onPress={handleFavoritePress} />
        </View>
        <View style={$verticalContent}>
          <Text text={tour.title} weight="semiBold" size="md" numberOfLines={1} />
          <Text text={formatDuration(tour.durationMin)} size="xxs" style={$durationText} />
          <StarRating rating={tour.rating} reviewCount={tour.reviewCount} style={$starRating} />
          {!tour.purchased && tour.price && (
            <View style={$priceContainer}>
              <Text
                text={`${tour.price.toFixed(2)} EUR`}
                size="sm"
                weight="semiBold"
                style={[themed($primaryColor), !tour.premium && themed($priceDiscounted)]}
              />
              {!tour.premium && (
                <Text
                  tx="tourCard:free"
                  size="sm"
                  weight="semiBold"
                  style={themed($primaryColor)}
                />
              )}
            </View>
          )}
          {tour.purchasedAt && (
            <Text
              tx="tourCard:purchasedOn"
              txOptions={{ date: new Date(tour.purchasedAt).toLocaleDateString() }}
              size="xxs"
              style={$purchasedText}
            />
          )}

          {progress > 0 && (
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
        {tour.coverUrl && (
          <AutoImage
            source={{ uri: tour.coverUrl }}
            maxWidth={TOUR_CARD_WIDTH}
            maxHeight={140}
            style={$image}
          />
        )}
        <PressableHeart isFavorite={isFavorite} onPress={handleFavoritePress} />
      </View>
      <View style={$content}>
        <Text text={tour.title} weight="semiBold" size="md" numberOfLines={1} />
        <Text text={formatDuration(tour.durationMin)} size="xxs" style={$durationText} />
        <StarRating rating={tour.rating} reviewCount={tour.reviewCount} style={$starRating} />
        {!tour.purchased && tour.price && (
          <View style={$priceContainer}>
            <Text
              text={`${tour.price.toFixed(2)} EUR`}
              size="sm"
              weight="semiBold"
              style={[themed($primaryColor), !tour.premium && themed($priceDiscounted)]}
            />
            {!tour.premium && (
              <Text text={"Free"} size="sm" weight="semiBold" style={themed($primaryColor)} />
            )}
          </View>
        )}
        {tour.purchasedAt && (
          <Text
            text={`Purchased on ${new Date(tour.purchasedAt).toLocaleDateString()}`}
            size="xxs"
            style={$purchasedText}
          />
        )}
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

const $starRating: ViewStyle = {
  marginTop: 8,
}

const $durationText: TextStyle = {
  marginLeft: 2,
}

const $purchasedText: TextStyle = {
  marginTop: 4,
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

const $priceContainer: ViewStyle = {
  alignItems: "center",
  flexDirection: "row",
  gap: 4,
}

const $priceDiscounted: ThemedStyle<TextStyle> = (theme) => ({
  textDecorationLine: "line-through",
  color: theme.colors.textDim,
})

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
