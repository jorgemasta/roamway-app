import { useEffect, useState, useRef } from "react"
import {
  FlatList,
  View,
  Pressable,
  Alert,
  type ViewStyle,
  type TextStyle,
  ImageStyle,
} from "react-native"
import { Stack, useLocalSearchParams, useRouter } from "expo-router"
import {
  Play,
  Clock,
  CheckCircle,
  Circle,
  Lock,
  MapPin,
  Navigation,
  ShoppingCart,
} from "lucide-react-native"

import { AutoImage } from "@/components/AutoImage"
import { Button } from "@/components/Button"
import { Screen } from "@/components/Screen"
import { StarRating } from "@/components/StarRating"
import { StatRow } from "@/components/StatRow"
import { Text } from "@/components/Text"
import { translate } from "@/i18n/translate"
import { POI } from "@/models/types"
import { audioPlayer } from "@/services/audioPlayer"
import { useTourStore } from "@/stores/useTourStore"
import { useUserProgressStore } from "@/stores/useUserProgressStore"
import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"
import { openDirections } from "@/utils/mapLinking"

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
  const getTourProgress = useUserProgressStore((state) => state.getTourProgress)
  const isPoiVisited = useUserProgressStore((state) => state.isPoiVisited)
  const markPoiVisited = useUserProgressStore((state) => state.markPoiVisited)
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

  const tourProgress = getTourProgress(tour.id)
  const visitedCount = tourProgress?.visitedPoiIds.length || 0
  const totalPois = pois.length
  const progress = totalPois > 0 ? (visitedCount / totalPois) * 100 : 0

  // Get city and start location info
  const city = tour ? getCityById(tour.cityId) : undefined
  const firstPoi = pois[0]
  const startLocation = firstPoi?.address || city?.name || ""

  // Show buy button if tour is not purchased and has a price
  const showBuyButton = !tour.purchased && tour.price !== undefined

  const handlePlayTour = async () => {
    try {
      // Find first unvisited POI or start from beginning
      const firstUnvisited = pois.find((poi) => !isPoiVisited(tour.id, poi.id))
      const startPoi = firstUnvisited || pois[0]

      if (startPoi) {
        await audioPlayer.playTour(tour.id, tour.title, pois, startPoi.id)
        // Open full player modal after starting playback
        router.push("/player")
      }
    } catch (error) {
      Alert.alert(
        translate("common:error"),
        translate("tourDetailScreen:alerts.failedToStartPlayback"),
      )
      console.error(error)
    }
  }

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

  const handleToggleVisited = (poi: POI) => {
    const visited = isPoiVisited(tour.id, poi.id)
    markPoiVisited(tour.id, poi.id, !visited)
  }

  const handleBuyNow = () => {
    // TODO: Implement purchase flow
    console.log("Buy now pressed for tour:", tour.id)
    Alert.alert(translate("common:success"), "Purchase flow will be implemented here")
  }

  const handleOpenDirections = (poi: POI) => {
    if (poi.latitude && poi.longitude) {
      openDirections({
        latitude: poi.latitude,
        longitude: poi.longitude,
        label: poi.title,
        address: poi.address,
      })
    } else {
      Alert.alert(
        translate("common:locationUnavailable"),
        translate("tourDetailScreen:alerts.noLocationData"),
      )
    }
  }

  const renderPoiItem = ({ item, index }: { item: POI; index: number }) => {
    const visited = isPoiVisited(tour.id, item.id)
    const minutes = Math.floor(item.durationSec / 60)
    const seconds = item.durationSec % 60

    return (
      <View style={themed($poiCard)}>
        <Pressable style={$poiMain} onPress={() => handlePoiPress(item)}>
          <View style={$poiLeft}>
            <View style={themed($poiNumber)}>
              <Text
                text={String(index + 1)}
                size="sm"
                weight="semiBold"
                style={themed($primaryColor)}
              />
            </View>

            <View style={$poiContent}>
              <View style={$poiTitleRow}>
                <Text
                  text={item.title}
                  weight="medium"
                  size="md"
                  numberOfLines={2}
                  style={$poiTitle}
                />
                {tour.premium && (
                  <View style={themed($lockBadge)}>
                    <Lock size={14} color={colors.primary} />
                  </View>
                )}
              </View>

              <View style={$poiMeta}>
                <Clock size={14} color={colors.textDim} />
                <Text
                  text={`${minutes}:${seconds.toString().padStart(2, "0")}`}
                  size="sm"
                  style={[$poiDuration, themed($textDimColor)]}
                />

                {item.latitude && item.longitude && (
                  <Pressable style={themed($mapButton)} onPress={() => handleOpenDirections(item)}>
                    <MapPin size={14} color={colors.primary} />
                    <Text
                      tx="tourDetailScreen:directions"
                      size="xs"
                      weight="medium"
                      style={[$mapButtonText, themed($primaryColor)]}
                    />
                  </Pressable>
                )}
              </View>
            </View>
          </View>

          <Pressable
            style={$checkButton}
            onPress={() => handleToggleVisited(item)}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            {visited ? (
              <CheckCircle size={24} color="#10B981" />
            ) : (
              <Circle size={24} color={colors.textDim} />
            )}
          </Pressable>
        </Pressable>
      </View>
    )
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
            { paddingHorizontal: spacing.md },
            showBuyButton && {
              paddingBottom: buyButtonHeight + spacing.md,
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
                  style={[$starRating, { marginTop: spacing.sm }]}
                />
              </View>

              <View>
                <View style={[$tourStats, { marginTop: spacing.md, marginBottom: spacing.md }]}>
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

                {progress > 0 && (
                  <View style={$progressBarContainer}>
                    <View style={themed($progressBar)}>
                      <View
                        style={[
                          $progressFill,
                          { width: `${progress}%`, backgroundColor: colors.primary },
                        ]}
                      />
                    </View>
                    <Text
                      text={`${Math.round(progress)}%`}
                      size="sm"
                      weight="semiBold"
                      style={[$progressText, themed($primaryColor)]}
                    />
                  </View>
                )}

                <Button
                  tx="tourDetailScreen:playTour"
                  onPress={handlePlayTour}
                  style={themed($playButton)}
                  textStyle={[$playButtonText, themed($primaryTextColor)]}
                  LeftAccessory={(props) => (
                    <View {...props}>
                      <Play size={24} color={colors.palette.neutral100} />
                    </View>
                  )}
                />
              </View>

              {/* POIs Section Title */}
              <View style={[$poisSection, { paddingTop: spacing.lg }]}>
                <Text
                  tx="tourDetailScreen:pointsOfInterest"
                  weight="semiBold"
                  size="md"
                  style={$sectionTitle}
                />
              </View>
            </View>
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
                <Text
                  text={tour.price ? `${tour.price.toFixed(2)} EUR` : translate("tourCard:free")}
                  weight="bold"
                  size="lg"
                  style={themed($floatingButtonPrice)}
                />
                {tour.premium && (
                  <Text
                    tx="favoritesScreen:premium"
                    size="xs"
                    style={themed($floatingButtonLabel)}
                  />
                )}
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

const $tourStats: ViewStyle = {
  gap: 12,
}

const $progressBarContainer: ViewStyle = {
  alignItems: "center",
  flexDirection: "row",
  marginBottom: 16,
}

const $progressBar: ThemedStyle<ViewStyle> = (theme) => ({
  borderRadius: 4,
  flex: 1,
  height: 8,
  overflow: "hidden",
  backgroundColor: theme.colors.palette.neutral200,
})

const $progressFill: ViewStyle = {
  borderRadius: 4,
  height: "100%",
}

const $progressText: TextStyle = {
  marginLeft: 12,
  minWidth: 40,
}

const $playButton: ThemedStyle<ViewStyle> = (theme) => ({
  alignItems: "center",
  borderRadius: 12,
  flexDirection: "row",
  justifyContent: "center",
  padding: 16,
  backgroundColor: theme.colors.primary,
})

const $playButtonText: TextStyle = {
  fontSize: 18,
  fontWeight: "600",
  marginLeft: 8,
}

const $poisSection: ViewStyle = {}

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

const $floatingButtonPrice: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.text,
})

const $floatingButtonLabel: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.textDim,
  marginTop: 2,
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

const $poiCard: ThemedStyle<ViewStyle> = (theme) => ({
  borderRadius: 12,
  elevation: 1,
  marginBottom: 12,
  overflow: "hidden",
  backgroundColor: theme.colors.palette.neutral100,
  shadowColor: theme.colors.palette.neutral800,
  shadowOffset: { width: 0, height: 1 },
  shadowOpacity: 0.05,
  shadowRadius: 2,
})

const $poiMain: ViewStyle = {
  alignItems: "center",
  flexDirection: "row",
  padding: 16,
}

const $poiLeft: ViewStyle = {
  alignItems: "center",
  flexDirection: "row",
  flex: 1,
}

const $poiNumber: ThemedStyle<ViewStyle> = (theme) => ({
  alignItems: "center",
  borderRadius: 16,
  height: 32,
  justifyContent: "center",
  width: 32,
  backgroundColor: theme.colors.palette.primary50,
})

const $poiContent: ViewStyle = {
  flex: 1,
  marginLeft: 12,
}

const $poiTitleRow: ViewStyle = {
  alignItems: "center",
  flexDirection: "row",
  marginBottom: 6,
}

const $poiTitle: TextStyle = {
  flex: 1,
}

const $lockBadge: ThemedStyle<ViewStyle> = (theme) => ({
  borderRadius: 6,
  marginLeft: 8,
  padding: 4,
  backgroundColor: theme.colors.palette.primary100,
})

const $poiMeta: ViewStyle = {
  alignItems: "center",
  flexDirection: "row",
}

const $poiDuration: TextStyle = {
  marginLeft: 6,
}

const $mapButton: ThemedStyle<ViewStyle> = (theme) => ({
  alignItems: "center",
  borderRadius: 6,
  flexDirection: "row",
  marginLeft: 12,
  paddingHorizontal: 8,
  paddingVertical: 4,
  backgroundColor: theme.colors.palette.primary50,
})

const $mapButtonText: TextStyle = {
  marginLeft: 4,
}

const $checkButton: ViewStyle = {
  padding: 8,
}

const $primaryColor: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.primary,
})

const $primaryTextColor: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.palette.neutral100,
})

const $textDimColor: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.textDim,
})

const $starRating: ViewStyle = {
  marginTop: 4,
}
