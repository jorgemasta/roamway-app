import { FlatList, View, Pressable, type ViewStyle, type TextStyle } from "react-native"
import { Stack, useLocalSearchParams, useRouter } from "expo-router"
import { ChevronLeft, Clock, Lock, MapPin } from "lucide-react-native"

import { Screen } from "@/components/Screen"
import { Text } from "@/components/Text"
import { Tour } from "@/models/types"
import { useTourStore } from "@/stores/useTourStore"
import { useUserProgressStore } from "@/stores/useUserProgressStore"
import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"

/**
 * City Detail Screen - Shows tours for a selected city
 */
export default function CityDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>()
  const router = useRouter()
  const { theme, themed } = useAppTheme()
  const { colors, spacing } = theme

  const getCityById = useTourStore((state) => state.getCityById)
  const getToursByCity = useTourStore((state) => state.getToursByCity)
  const getVisitedCount = useUserProgressStore((state) => state.getVisitedCount)

  const city = id ? getCityById(id) : undefined
  const tours = id ? getToursByCity(id) : []

  if (!city) {
    return (
      <Screen preset="fixed">
        <Text text="City not found" />
      </Screen>
    )
  }

  const renderTourItem = ({ item }: { item: Tour }) => {
    const visitedCount = getVisitedCount(item.id)
    const totalPois = item.defaultPoiOrder.length
    const progress = totalPois > 0 ? (visitedCount / totalPois) * 100 : 0

    return (
      <Pressable
        style={themed($tourCard)}
        onPress={() => router.push(`/(tabs)/(explore)/tour/${item.id}`)}
      >
        <View style={$tourHeader}>
          <View style={$tourTitleContainer}>
            <Text text={item.title} weight="semiBold" size="md" style={$tourTitle} />
            {item.premium && (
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

          {item.summary && (
            <Text
              text={item.summary}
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
              text={`${item.durationMin} min`}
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
      </Pressable>
    )
  }

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          title: city.name,
          headerBackTitle: "Cities",
          headerLeft: () => (
            <Pressable onPress={() => router.back()} style={{ marginLeft: spacing.xs }}>
              <ChevronLeft size={24} color={colors.primary} />
            </Pressable>
          ),
        }}
      />

      <Screen preset="fixed" safeAreaEdges={[]}>
        <FlatList
          data={tours}
          renderItem={renderTourItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={[$listContent, { paddingHorizontal: spacing.lg }]}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <View>
              <View
                style={[
                  themed($cityHeader),
                  { paddingVertical: spacing.lg, borderBottomColor: colors.separator },
                ]}
              >
                <Text text={city.name} weight="bold" size="xxl" />
                {city.description && (
                  <Text
                    text={city.description}
                    size="sm"
                    style={[$cityDescription, themed($textDimColor), { marginTop: spacing.sm }]}
                  />
                )}
              </View>
              <View style={[$toursSection, { paddingTop: spacing.lg }]}>
                <Text
                  text={`Tours (${tours.length})`}
                  weight="semiBold"
                  size="md"
                  style={[$sectionTitle, { marginBottom: spacing.md }]}
                />
              </View>
            </View>
          }
        />
      </Screen>
    </>
  )
}

const $cityHeader: ThemedStyle<ViewStyle> = () => ({
  borderBottomWidth: 1,
})

const $cityDescription: TextStyle = {
  lineHeight: 20,
}

const $toursSection: ViewStyle = {}

const $sectionTitle: TextStyle = {}

const $listContent: ViewStyle = {
  paddingBottom: 20,
}

const $tourCard: ThemedStyle<ViewStyle> = (theme) => ({
  borderRadius: 16,
  elevation: 2,
  marginBottom: 12,
  padding: 16,
  backgroundColor: theme.colors.palette.neutral100,
  shadowColor: theme.colors.palette.neutral800,
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.05,
  shadowRadius: 4,
})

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
