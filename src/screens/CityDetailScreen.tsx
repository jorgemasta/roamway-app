import { FlatList, View, type ViewStyle, type TextStyle } from "react-native"
import { Stack, useLocalSearchParams } from "expo-router"

import { Screen } from "@/components/Screen"
import { Text } from "@/components/Text"
import { TourCard } from "@/components/TourCard"
import { translate } from "@/i18n/translate"
import { Tour } from "@/models/types"
import { useTourStore } from "@/stores/useTourStore"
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

  const getCityById = useTourStore((state) => state.getCityById)
  const getToursByCity = useTourStore((state) => state.getToursByCity)

  const city = id ? getCityById(id) : undefined
  const tours = id ? getToursByCity(id) : []

  if (!city) {
    return (
      <Screen preset="fixed">
        <Text tx="cityDetailScreen:cityNotFound" />
      </Screen>
    )
  }

  const renderTourItem = ({ item }: { item: Tour }) => {
    return <TourCard tour={item} variant="horizontal" />
  }

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          title: city.name,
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
                  text={`${translate("cityDetailScreen:tours")} (${tours.length})`}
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

const $textDimColor: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.textDim,
})
