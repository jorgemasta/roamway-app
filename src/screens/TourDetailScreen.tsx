import { useState, useRef, useCallback } from "react"
import { FlatList, View, Alert, type ViewStyle, type TextStyle, ImageStyle } from "react-native"
import { Stack, useLocalSearchParams, useRouter } from "expo-router"
import { MapPin, Navigation, CreditCard } from "lucide-react-native"

import { AutoImage } from "@/components/AutoImage"
import { Button } from "@/components/Button"
import { PoiCard } from "@/components/PoiCard"
import { PoiCardSkeleton } from "@/components/PoiCard.skeleton"
import { Screen } from "@/components/Screen"
import { StarRating } from "@/components/StarRating"
import { StatRow } from "@/components/StatRow"
import { Text } from "@/components/Text"
import { TourCard } from "@/components/TourCard"
import { TourMap } from "@/components/TourMap"
import { translate } from "@/i18n/translate"
import { audioPlayer } from "@/services/audioPlayer"
import type { POIWithTranslation } from "@/services/supabase/queries"
import {
  useCityById,
  usePoisByTourId,
  useTourById,
  useToursByCity,
} from "@/services/supabase/queries"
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

  // Fetch data from Supabase
  const { data: tour, isLoading: isLoadingTour } = useTourById(id || "")
  const { data: pois = [], isLoading: isLoadingPois } = usePoisByTourId(id || "")
  const { data: city } = useCityById(tour?.city_id || "")
  const { data: allToursInCity = [] } = useToursByCity(tour?.city_id || "")

  const [buyButtonHeight, setBuyButtonHeight] = useState(0)
  const buyButtonRef = useRef<View>(null)

  // Callbacks - must be declared before early returns (handle undefined tour/pois safely)
  const startPlayback = useCallback(
    async (poi: POIWithTranslation) => {
      if (!tour || !pois.length) return
      try {
        await audioPlayer.playTour(tour.id, tour.name, pois, poi.id || "")
        // Open full player modal after starting playback
        router.push("/player")
      } catch {
        Alert.alert(
          translate("common:error"),
          translate("tourDetailScreen:alerts.failedToStartPlayback"),
        )
      }
    },
    [tour, pois, router],
  )

  const isLoading = isLoadingTour || isLoadingPois

  if (isLoading) {
    return (
      <>
        <Stack.Screen
          options={{
            headerShown: true,
            title: "",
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
            data={Array.from({ length: 2 })}
            keyExtractor={(_, index) => `skeleton-poi-${index}`}
            renderItem={() => <PoiCardSkeleton />}
            contentContainerStyle={[
              $listContent,
              {
                padding: spacing.md,
              },
            ]}
            showsVerticalScrollIndicator={false}
          />
        </Screen>
      </>
    )
  }

  if (!tour) {
    return (
      <Screen preset="fixed">
        <Text tx="tourDetailScreen:tourNotFound" />
      </Screen>
    )
  }

  const totalPois = pois.length

  // Get start location info
  const firstPoi = pois[0]
  const startLocation = firstPoi?.subtitle || city?.canonical_name || ""

  // Get other tours in the same city (excluding current tour)
  const otherTours = allToursInCity.filter((t) => t.id !== tour.id)

  // Show subscribe button for premium tours - TODO: Check user subscription status
  const showSubscribeButton = false // Disabled until subscription system is implemented
  const requiresSubscription = tour.requires_subscription

  const coverImage = tour.images?.[0] || null

  const handlePoiPress = (poi: POIWithTranslation) => {
    // TODO: Check if tour requires subscription and user has active subscription

    if (!tour) return

    // Start playback (POI will start paused, and location hint will show if available)
    startPlayback(poi)
  }

  const handleSubscribe = () => {
    // TODO: Implement subscription flow
    console.log("Subscribe pressed for premium tour:", tour.id)
    Alert.alert(translate("common:success"), "Subscription flow will be implemented here")
  }

  const renderPoiItem = ({ item, index }: { item: POIWithTranslation; index: number }) => {
    return <PoiCard poi={item} index={index} onPress={handlePoiPress} />
  }

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          title: tour.name,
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
          keyExtractor={(item) => item.id || ""}
          contentContainerStyle={[
            $listContent,
            {
              paddingHorizontal: spacing.md,
            },
            showSubscribeButton && {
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
                {coverImage && <AutoImage source={coverImage} style={themed($coverImage)} />}
                <Text text={tour.name} weight="bold" size="lg" style={$tourTitle} />
                <StarRating
                  rating={tour.rating}
                  reviewCount={tour.rating_count}
                  style={{ marginTop: spacing.xxs, marginBottom: spacing.sm }}
                />
                {tour.summary && (
                  <Text
                    text={tour.summary}
                    size="sm"
                    style={[$tourSummary, themed($textDimColor), { marginTop: spacing.xs }]}
                  />
                )}
              </View>

              <View style={themed($tourStats)}>
                {/* TODO: Add duration when available in schema */}
                {/* <StatRow
                  icon={<Clock size={20} color={colors.textDim} />}
                  text={`${tour.durationMin} ${translate("tourDetailScreen:minutes")}`}
                /> */}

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

              {/* Tour Map */}
              <TourMap pois={pois} />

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
                  txOptions={{ city: city?.canonical_name || "" }}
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

        {showSubscribeButton && requiresSubscription && (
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
                <Text
                  tx="tourDetailScreen:premiumContent"
                  weight="semiBold"
                  size="md"
                  style={themed($premiumLabel)}
                />
                <StarRating rating={tour.rating} reviewCount={tour.rating_count} />
              </View>
              <Button
                tx="tourDetailScreen:subscribe"
                onPress={handleSubscribe}
                style={themed($floatingButton)}
                textStyle={[$floatingButtonText, themed($primaryTextColor)]}
                LeftAccessory={(props) => (
                  <View {...props}>
                    <CreditCard size={20} color={colors.palette.neutral100} />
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
  alignItems: "flex-start",
})

const $coverImage: ThemedStyle<ImageStyle> = (theme) => ({
  height: "auto",
  width: "100%",
  aspectRatio: 1.2,
  borderRadius: 12,
  objectFit: "cover",
  marginBottom: theme.spacing.md,
})

const $tourTitle: TextStyle = {
  textAlign: "left",
  lineHeight: 28,
}

const $tourSummary: TextStyle = {
  lineHeight: 20,
  textAlign: "left",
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

const $premiumLabel: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.text,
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
