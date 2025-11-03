import { Pressable, View, type ViewStyle, type TextStyle, type ImageStyle } from "react-native"
import { useRouter } from "expo-router"
import { Heart, Clock, Star, Lock, MapPin } from "lucide-react-native"

import { Tour } from "@/models/types"
import { useUserProgressStore } from "@/stores/useUserProgressStore"
import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"

import { AutoImage } from "./AutoImage"
import { Text } from "./Text"

const TOUR_CARD_WIDTH = 240
const TOTAL_STARS = 5

type TourCardVariant = "horizontal" | "vertical"

interface TourCardProps {
  tour: Tour
  variant?: TourCardVariant
}

const formatDuration = (minutes: number): string => {
  const hours = Math.floor(minutes / 60)
  const mins = minutes % 60
  if (hours > 0) {
    return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`
  }
  return `${mins}m`
}

const formatReviewCount = (count?: number): string => {
  if (!count) return ""
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}K`
  }
  return count.toString()
}

interface StarRatingProps {
  rating: number
  reviewCount?: number
}

const StarRating = ({ rating, reviewCount }: StarRatingProps) => {
  const { theme } = useAppTheme()
  const { colors } = theme
  const fullStars = Math.floor(rating)
  const hasPartialStar = rating % 1 !== 0
  const partialStarFill = rating % 1
  const secondaryColor = colors.palette.secondary800

  return (
    <View style={$starRatingContainer}>
      <View style={$starsContainer}>
        {Array.from({ length: TOTAL_STARS }, (_, index) => {
          const starIndex = index + 1
          const isFull = starIndex <= fullStars
          const isPartial = starIndex === fullStars + 1 && hasPartialStar

          return (
            <View key={starIndex} style={$starWrapper}>
              <Star size={14} color={secondaryColor} fill="none" strokeWidth={1.5} />
              {isFull && (
                <View style={$absoluteFill}>
                  <Star size={14} color={secondaryColor} fill={secondaryColor} strokeWidth={0} />
                </View>
              )}
              {isPartial && (
                <View
                  style={[
                    $absoluteFill,
                    $partialStarOverflow,
                    {
                      width: `${partialStarFill * 100}%`,
                    },
                  ]}
                >
                  <Star size={14} color={secondaryColor} fill={secondaryColor} strokeWidth={0} />
                </View>
              )}
            </View>
          )
        })}
        <Text text={rating.toFixed(1)} size="sm" style={$ratingText} />
      </View>
      {reviewCount !== undefined && reviewCount > 0 && (
        <Text text={`(${formatReviewCount(reviewCount)})`} size="sm" style={$reviewCount} />
      )}
    </View>
  )
}

export function TourCard({ tour, variant = "horizontal" }: TourCardProps) {
  const router = useRouter()
  const { theme, themed } = useAppTheme()
  const { colors, spacing } = theme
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

  if (variant === "vertical") {
    return (
      <Pressable
        onPress={() => router.push(`/(tabs)/(explore)/tour/${tour.id}`)}
        style={themed($verticalContainer)}
      >
        {tour.coverUrl && <AutoImage source={{ uri: tour.coverUrl }} style={$verticalImage} />}
        <View style={$verticalContent}>
          <View style={$tourHeader}>
            <View style={$tourTitleContainer}>
              <Text text={tour.title} weight="semiBold" size="md" style={$tourTitle} />
              {tour.premium && (
                <View style={themed($premiumBadge)}>
                  <Lock size={12} color={colors.primary} />
                  <Text
                    text="Premium"
                    size="xs"
                    weight="semiBold"
                    style={[$premiumText, themed($primaryColor)]}
                  />
                </View>
              )}
            </View>

            {tour.summary && (
              <Text
                text={tour.summary}
                size="sm"
                numberOfLines={2}
                style={[$tourSummary, themed($textDimColor)]}
              />
            )}
          </View>

          <View style={themed($tourFooter)}>
            <View style={$tourMeta}>
              <Clock size={16} color={colors.textDim} />
              <Text
                text={`${tour.durationMin} min`}
                size="sm"
                style={[$tourMetaText, themed($textDimColor)]}
              />

              <MapPin size={16} color={colors.textDim} style={{ marginLeft: spacing.sm }} />
              <Text
                text={`${totalPois} stops`}
                size="sm"
                style={[$tourMetaText, themed($textDimColor)]}
              />
            </View>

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
        </View>
      </Pressable>
    )
  }

  return (
    <Pressable
      onPress={() => router.push(`/(tabs)/(explore)/tour/${tour.id}`)}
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
        <Pressable onPress={handleFavoritePress} style={themed($favoriteButton)}>
          <Heart
            size={18}
            color={isFavorite ? "#EF4444" : colors.palette.neutral800}
            fill={isFavorite ? "#EF4444" : "none"}
            strokeWidth={2}
          />
        </Pressable>
      </View>
      <View style={$content}>
        <Text text={tour.title} weight="semiBold" size="md" numberOfLines={1} />
        <View style={$metaRow}>
          <StarRating rating={tour.rating} reviewCount={tour.reviewCount} />
          <View style={$durationContainer}>
            <Clock size={14} color={colors.palette.neutral600} />
            <Text text={formatDuration(tour.durationMin)} size="sm" style={$durationText} />
          </View>
        </View>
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

const $favoriteButton: ThemedStyle<ViewStyle> = (theme) => ({
  alignItems: "center",
  borderRadius: 16,
  elevation: 3,
  height: 32,
  justifyContent: "center",
  position: "absolute",
  right: 8,
  top: 8,
  width: 32,
  backgroundColor: `${theme.colors.palette.neutral100}E6`,
  shadowColor: theme.colors.palette.neutral800,
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.1,
  shadowRadius: 3,
})

const $content: ViewStyle = {
  padding: 12,
}

const $metaRow: ViewStyle = {
  alignItems: "center",
  flexDirection: "row",
  justifyContent: "space-between",
  marginTop: 8,
}

const $starRatingContainer: ViewStyle = {
  alignItems: "center",
  flexDirection: "row",
  gap: 6,
}

const $starsContainer: ViewStyle = {
  alignItems: "center",
  flexDirection: "row",
  gap: 2,
}

const $starWrapper: ViewStyle = {
  height: 14,
  position: "relative",
  width: 14,
}

const $absoluteFill: ViewStyle = {
  position: "absolute",
  top: 0,
  left: 0,
  bottom: 0,
  right: 0,
}

const $partialStarOverflow: ViewStyle = {
  overflow: "hidden",
}

const $ratingText: TextStyle = {
  marginLeft: 4,
}

const $reviewCount: TextStyle = {
  marginLeft: 4,
}

const $durationContainer: ViewStyle = {
  alignItems: "center",
  flexDirection: "row",
  gap: 4,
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

const $verticalImage: ImageStyle = {
  width: 80,
  height: 80,
  backgroundColor: "#E5E5E5",
  borderRadius: 12,
}

const $verticalContent: ViewStyle = {
  flex: 1,
}

const $tourHeader: ViewStyle = {
  marginBottom: 12,
}

const $tourTitleContainer: ViewStyle = {
  alignItems: "center",
  flexDirection: "row",
  marginBottom: 8,
}

const $tourTitle: TextStyle = {
  flex: 1,
}

const $premiumBadge: ThemedStyle<ViewStyle> = (theme) => ({
  alignItems: "center",
  borderRadius: 8,
  flexDirection: "row",
  marginLeft: 8,
  paddingHorizontal: 8,
  paddingVertical: 4,
  backgroundColor: theme.colors.palette.primary100,
})

const $premiumText: TextStyle = {
  marginLeft: 4,
}

const $tourSummary: TextStyle = {
  lineHeight: 20,
}

const $tourFooter: ThemedStyle<ViewStyle> = (theme) => ({
  borderTopWidth: 1,
  borderTopColor: theme.colors.separator,
  paddingTop: 12,
})

const $tourMeta: ViewStyle = {
  alignItems: "center",
  flexDirection: "row",
  marginBottom: 8,
}

const $tourMetaText: TextStyle = {
  marginLeft: 6,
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

const $textDimColor: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.textDim,
})
