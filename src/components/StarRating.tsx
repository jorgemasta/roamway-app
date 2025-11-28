import { View, type ViewStyle, type TextStyle, StyleProp } from "react-native"
import { Star } from "lucide-react-native"

import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"

import { Text } from "./Text"

const TOTAL_STARS = 5

interface StarRatingProps {
  rating: number
  reviewCount?: number
  style?: StyleProp<ViewStyle>
}

const formatReviewCount = (count?: number): string => {
  if (!count) return ""
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}K`
  }
  return count.toString()
}

/**
 * StarRating component
 * @param rating - The rating value (0-50)
 * @param reviewCount - The number of reviews
 * @param style - The style of the component
 * @returns The StarRating component
 */
export function StarRating({ rating: ratingNoDecimals, reviewCount, style }: StarRatingProps) {
  const rating = ratingNoDecimals / 10
  const { theme, themed } = useAppTheme()
  const { colors } = theme
  const fullStars = Math.floor(rating)
  const hasPartialStar = rating % 1 !== 0
  const partialStarFill = rating % 1
  const secondaryColor = colors.palette.secondary800

  return (
    <View style={[style, $starRatingContainer]}>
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
        <Text text={rating.toFixed(1)} size="xs" style={$ratingText} />
      </View>
      {reviewCount !== undefined && reviewCount > 10 && (
        <Text text={`(${formatReviewCount(reviewCount)})`} size="xs" style={themed($reviewCount)} />
      )}
    </View>
  )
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

const $reviewCount: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.textDim,
})
