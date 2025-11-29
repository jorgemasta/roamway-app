import { FlatList, View, type ViewStyle, type TextStyle } from "react-native"
import { Stack, useLocalSearchParams } from "expo-router"

import { Screen } from "@/components/Screen"
import { Skeleton } from "@/components/Skeleton"
import { Text } from "@/components/Text"
import { TourCard } from "@/components/TourCard"
import { TourCardSkeleton } from "@/components/TourCard.skeleton"
import { translate } from "@/i18n/translate"
import type { TourWithTranslation } from "@/services/supabase/queries"
import { useCityById, useToursByCity } from "@/services/supabase/queries"
import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"

/**
 * Shared City Detail Screen Component - Shows tours for a selected city
 * Automatically detects context (explore or purchased) from route segments
 */
export function CityDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>()
  const { theme, themed } = useAppTheme()
  const { colors, spacing } = theme

  const { data: city, isLoading: cityLoading } = useCityById(id || "")
  const { data: tours = [], isLoading: toursLoading } = useToursByCity(id || "")

  const isLoading = cityLoading || toursLoading

  if (isLoading) {
    return (
      <>
        <Stack.Screen
          options={{
            headerShown: true,
            title: "",
            headerBackTitle: translate("cityDetailScreen:cities"),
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
            data={Array.from({ length: 5 })}
            keyExtractor={(_, index) => `skeleton-city-tour-${index}`}
            renderItem={() => <TourCardSkeleton variant="horizontal" />}
            contentContainerStyle={[$listContent, { paddingHorizontal: spacing.md }]}
            showsVerticalScrollIndicator={false}
            ListHeaderComponent={
              <View style={[$toursSection, { paddingTop: spacing.md }]}>
                <Skeleton
                  width={150}
                  height={20}
                  borderRadius={4}
                  style={themed(sectionTitleSkeleton)}
                />
              </View>
            }
          />
        </Screen>
      </>
    )
  }

  if (!city) {
    return (
      <Screen preset="fixed">
        <Text tx="cityDetailScreen:cityNotFound" />
      </Screen>
    )
  }

  const renderTourItem = ({ item }: { item: TourWithTranslation }) => {
    return <TourCard tour={item} variant="horizontal" />
  }

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          title: city.canonical_name,
          headerBackTitle: translate("cityDetailScreen:cities"),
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
          data={tours}
          renderItem={renderTourItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={[$listContent, { paddingHorizontal: spacing.md }]}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <View style={[$toursSection, { paddingTop: spacing.md }]}>
              <Text
                text={translate("cityDetailScreen:tours", {
                  count: tours.length,
                  cityName: city.canonical_name,
                })}
                size="xs"
                style={themed($sectionTitle)}
              />
            </View>
          }
        />
      </Screen>
    </>
  )
}

const $toursSection: ViewStyle = {}

const $sectionTitle: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.textDim,
  marginBottom: theme.spacing.sm,
})

const sectionTitleSkeleton: ThemedStyle<ViewStyle> = (theme) => ({
  marginBottom: theme.spacing.sm,
})

const $listContent: ViewStyle = {
  paddingBottom: 20,
}
