import { useEffect, useState, useRef } from "react"
import { FlatList, View, Alert, type ViewStyle, type TextStyle, ImageStyle } from "react-native"
import { Stack, useLocalSearchParams, useRouter } from "expo-router"
import { Clock, MapPin, Navigation, ShoppingCart } from "lucide-react-native"

import { AutoImage } from "@/components/AutoImage"
import { Button } from "@/components/Button"
import { PoiCard } from "@/components/PoiCard"
import { Screen } from "@/components/Screen"
import { StarRating } from "@/components/StarRating"
import { StatRow } from "@/components/StatRow"
import { Text } from "@/components/Text"
import { TourCard } from "@/components/TourCard"
import { translate } from "@/i18n/translate"
import { POI } from "@/models/types"
import { audioPlayer } from "@/services/audioPlayer"
import { useTourStore } from "@/stores/useTourStore"
import { useUserProgressStore } from "@/stores/useUserProgressStore"
import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"

/**
 * Shared Tour Detail Screen Component - Shows POIs for a selected tour
 * Can be used in both explore and purchased contexts
 */
export function TourDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>()
  const router = useRouter()
  const { theme, themed } = useAppTheme()
  const { colors, spacing } = theme

  const getTourById = useTourStore((state) => state.getTourById)
  const tour = id ? getTourById(id) : undefined
  const getCityById = useTourStore((state) => state.getCityById)
  const getPoisByIds = useTourStore((state) => state.getPoisByIds)
  const getToursByCity = useTourStore((state) => state.getToursByCity)
  const getCustomPoiOrder = useUserProgressStore((state) => state.getCustomPoiOrder)

  const [pois, setPois] = useState<POI[]>([])
  const [buyButtonHeight, setBuyButtonHeight] = useState(0)
  const buyButtonRef = useRef<View>(null)

  useEffect(() => {
    if (tour) {
      // Get custom order or use default
      const customOrder = getCustomPoiOrder(tour.id)
      const order = customOrder || tour.defaultPoiOrder
      const poisData = getPoisByIds(order)
      setPois(poisData)
    }
  }, [tour, getCustomPoiOrder, getPoisByIds])

  if (!tour) {
    return (
      <Screen preset="fixed">
        <Text tx="tourDetailScreen:tourNotFound" />
      </Screen>
    )
  }

  const totalPois = pois.length

  // Get city and start location info
  const city = tour ? getCityById(tour.cityId) : undefined
  const firstPoi = pois[0]
  const startLocation = firstPoi?.address || city?.name || ""

  // Get other tours in the same city (excluding current tour)
  const otherTours = tour ? getToursByCity(tour.cityId).filter((t) => t.id !== tour.id) : []

  // Show buy button if tour is not purchased and has a price
  const showBuyButton = !tour.purchased && tour.price !== undefined

  const handlePoiPress = async (poi: POI) => {
    // Check if premium and locked (POIs inherit premium status from tour)
    if (tour.premium) {
      Alert.alert(
        translate("common:premiumContent"),
        translate("tourDetailScreen:alerts.premiumSubscriptionRequired"),
        [
          { text: translate("common:maybeLater"), style: "cancel" },
          {
            text: translate("common:viewPlans"),
            onPress: () => console.log("Show paywall"),
          },
        ],
      )
      return
    }

    try {
      await audioPlayer.playTour(tour.id, tour.title, pois, poi.id)
      // Open full player modal after starting playback
      router.push("/player")
    } catch {
      Alert.alert(
        translate("common:error"),
        translate("tourDetailScreen:alerts.failedToStartPlayback"),
      )
    }
  }

  const handleBuyNow = () => {
    // TODO: Implement purchase flow
    console.log("Buy now pressed for tour:", tour.id)
    Alert.alert(translate("common:success"), "Purchase flow will be implemented here")
  }

  const renderPoiItem = ({ item, index }: { item: POI; index: number }) => {
    return <PoiCard poi={item} index={index} onPress={handlePoiPress} />
  }

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          title: tour.title,
          headerBackTitle: translate("tourDetailScreen:back"),
          headerBackButtonDisplayMode: "minimal",
          headerStyle: {
            backgroundColor: colors.background,
          },
          headerTitleStyle: {
            color: colors.text,
          },
        }}
      />

      <Screen preset="fixed" safeAreaEdges={[]}>
        <FlatList
          data={pois}
          renderItem={renderPoiItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={[
            $listContent,
            {
              paddingHorizontal: spacing.md,
            },
            showBuyButton && {
              paddingBottom: buyButtonHeight + spacing.xxl,
            },
          ]}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <View>
              {/* Tour Header */}
              <View
                style={[
                  themed($tourHeader),
                  {
                    paddingVertical: spacing.lg,
                    borderBottomColor: colors.separator,
                  },
                ]}
              >
                {tour.coverUrl && <AutoImage source={tour.coverUrl} style={themed($coverImage)} />}
                <Text text={tour.title} weight="bold" size="xl" style={$tourTitle} />
                {tour.summary && (
                  <Text
                    text={tour.summary}
                    size="sm"
                    style={[$tourSummary, themed($textDimColor), { marginTop: spacing.xs }]}
                  />
                )}

                <StarRating
                  rating={tour.rating}
                  reviewCount={tour.reviewCount}
                  style={{ marginTop: spacing.sm }}
                />
              </View>

              <View style={themed($tourStats)}>
                <StatRow
                  icon={<Clock size={20} color={colors.textDim} />}
                  text={`${tour.durationMin} ${translate("tourDetailScreen:minutes")}`}
                />

                <StatRow
                  icon={<Navigation size={20} color={colors.textDim} />}
                  text={`${totalPois} ${translate("tourDetailScreen:stops")}`}
                />

                {startLocation && (
                  <StatRow
                    icon={<MapPin size={20} color={colors.textDim} />}
                    text={startLocation}
                    numberOfLines={2}
                  />
                )}
              </View>

              {/* POIs Section Title */}
              <View style={{ paddingTop: spacing.xs }}>
                <Text
                  tx="tourDetailScreen:tourRoute"
                  weight="semiBold"
                  size="md"
                  style={$sectionTitle}
                />
              </View>
            </View>
          }
          ListFooterComponent={
            otherTours.length > 0 ? (
              <View style={{ marginTop: spacing.md }}>
                <Text
                  tx="tourDetailScreen:otherToursInCity"
                  txOptions={{ city: city?.name || "" }}
                  weight="semiBold"
                  size="md"
                  style={[$sectionTitle, { marginBottom: spacing.md }]}
                />
                <View style={{ marginHorizontal: -spacing.md }}>
                  <FlatList
                    data={otherTours}
                    renderItem={({ item }) => <TourCard tour={item} variant="vertical" />}
                    keyExtractor={(item) => item.id}
                    horizontal
                    contentContainerStyle={{ paddingHorizontal: spacing.md }}
                    showsHorizontalScrollIndicator={false}
                  />
                </View>
              </View>
            ) : null
          }
        />

        {showBuyButton && (
          <View
            ref={buyButtonRef}
            onLayout={(event) => {
              const { height } = event.nativeEvent.layout
              setBuyButtonHeight(height)
            }}
            style={[
              themed($floatingButtonContainer),
              {
                bottom: spacing.md,
                paddingHorizontal: spacing.md,
              },
            ]}
          >
            <View style={themed($floatingButtonContent)}>
              <View style={$floatingButtonInfo}>
                <View style={$priceContainer}>
                  <Text
                    text={`${tour.price?.toFixed(2) ?? "0.00"} EUR`}
                    weight={tour.premium ? "bold" : "medium"}
                    size={tour.premium ? "lg" : "sm"}
                    style={[
                      themed($floatingButtonPrice),
                      !tour.premium && themed($floatingButtonPriceDiscounted),
                    ]}
                  />
                  {!tour.premium && (
                    <Text
                      tx="tourCard:free"
                      size="lg"
                      weight="bold"
                      style={themed($floatingButtonPrice)}
                    />
                  )}
                </View>
                <StarRating rating={tour.rating} reviewCount={tour.reviewCount} />
              </View>
              <Button
                tx="tourDetailScreen:buyNow"
                onPress={handleBuyNow}
                style={themed($floatingButton)}
                textStyle={[$floatingButtonText, themed($primaryTextColor)]}
                LeftAccessory={(props) => (
                  <View {...props}>
                    <ShoppingCart size={20} color={colors.palette.neutral100} />
                  </View>
                )}
              />
            </View>
          </View>
        )}
      </Screen>
    </>
  )
}

const $tourHeader: ThemedStyle<ViewStyle> = () => ({
  borderBottomWidth: 1,
  alignItems: "center",
})

const $coverImage: ThemedStyle<ImageStyle> = (theme) => ({
  height: "auto",
  width: "100%",
  aspectRatio: 1,
  borderRadius: 12,
  objectFit: "cover",
  marginBottom: theme.spacing.md,
})

const $tourTitle: TextStyle = {
  textAlign: "center",
}

const $tourSummary: TextStyle = {
  lineHeight: 20,
  textAlign: "center",
}

const $tourStats: ThemedStyle<ViewStyle> = (theme) => ({
  gap: theme.spacing.md,
  borderBottomWidth: 1,
  borderBottomColor: theme.colors.separator,
  marginTop: theme.spacing.md,
  marginBottom: theme.spacing.md,
  paddingBottom: theme.spacing.md,
})

const $sectionTitle: TextStyle = {
  marginBottom: 16,
}

const $listContent: ViewStyle = {
  // paddingBottom: 20,
}

const $floatingButtonContainer: ThemedStyle<ViewStyle> = () => ({
  position: "absolute",
  left: 0,
  right: 0,
})

const $floatingButtonContent: ThemedStyle<ViewStyle> = (theme) => ({
  flexDirection: "row",
  alignItems: "center",
  gap: theme.spacing.md,
  backgroundColor: theme.colors.background,
  borderRadius: 16,
  padding: theme.spacing.md,
  shadowColor: theme.colors.palette.neutral800,
  shadowOffset: { width: 0, height: -2 },
  shadowOpacity: 0.1,
  shadowRadius: 8,
  elevation: 8,
})

const $floatingButtonInfo: ViewStyle = {
  flex: 1,
}

const $priceContainer: ViewStyle = {
  alignItems: "baseline",
  flexDirection: "row",
  gap: 4,
}

const $floatingButtonPrice: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.textDim,
})

const $floatingButtonPriceDiscounted: ThemedStyle<TextStyle> = (theme) => ({
  textDecorationLine: "line-through",
  color: theme.colors.textDim,
})

const $floatingButton: ThemedStyle<ViewStyle> = (theme) => ({
  alignItems: "center",
  borderRadius: 12,
  flexDirection: "row",
  justifyContent: "center",
  paddingHorizontal: theme.spacing.lg,
  paddingVertical: theme.spacing.md,
  backgroundColor: theme.colors.primary,
  minWidth: 120,
})

const $floatingButtonText: TextStyle = {
  fontSize: 16,
  fontWeight: "600",
  marginLeft: 8,
}

const $primaryTextColor: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.palette.neutral100,
})

const $textDimColor: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.textDim,
})
