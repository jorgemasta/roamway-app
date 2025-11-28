import { useState } from "react"
import { View, Pressable, FlatList, type ViewStyle, type TextStyle } from "react-native"
import { useRouter } from "expo-router"
import { ChevronDown, ChevronUp, Search } from "lucide-react-native"

import { CityCard } from "@/components/CityCard"
import { CityCardSkeleton } from "@/components/CityCard.skeleton"
import { Screen } from "@/components/Screen"
import { Text } from "@/components/Text"
import { TextField } from "@/components/TextField"
import { TourCard } from "@/components/TourCard"
import { TourCardSkeleton } from "@/components/TourCard.skeleton"
import { TxKeyPath } from "@/i18n"
import { useCities, useTours } from "@/services/supabase/queries"
import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"

/**
 * Explore Screen - Discovery Interface
 */
export default function ExploreScreen() {
  const router = useRouter()
  const { theme, themed } = useAppTheme()
  const { colors, spacing } = theme
  const [searchQuery, setSearchQuery] = useState("")
  const [expandedFaqId, setExpandedFaqId] = useState<string | null>(null)

  // Fetch data from Supabase using TanStack Query
  const { data: cities = [], isLoading: citiesLoading } = useCities()
  const { data: tours = [], isLoading: toursLoading } = useTours()

  // FAQ data
  const faqs: Array<{ id: string; questionTx: TxKeyPath; answerTx: TxKeyPath }> = [
    {
      id: "1",
      questionTx: "exploreScreen:faq.question1",
      answerTx: "exploreScreen:faq.answer1",
    },
    {
      id: "2",
      questionTx: "exploreScreen:faq.question2",
      answerTx: "exploreScreen:faq.answer2",
    },
    {
      id: "3",
      questionTx: "exploreScreen:faq.question3",
      answerTx: "exploreScreen:faq.answer3",
    },
    {
      id: "4",
      questionTx: "exploreScreen:faq.question4",
      answerTx: "exploreScreen:faq.answer4",
    },
    {
      id: "5",
      questionTx: "exploreScreen:faq.question5",
      answerTx: "exploreScreen:faq.answer5",
    },
  ]

  const toggleFaq = (faqId: string) => {
    setExpandedFaqId(expandedFaqId === faqId ? null : faqId)
  }

  // Get most popular tours (sorted by favorite_count)
  const popularTours = [...tours].sort((a, b) => b.favorite_count - a.favorite_count).slice(0, 10)

  // Filter cities and tours based on search
  const filteredCities = cities.filter(
    (city) =>
      city.canonical_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      city.country.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const filteredTours = tours.filter(
    (tour) =>
      tour.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tour.summary?.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const isLoading = citiesLoading || toursLoading

  return (
    <Screen preset="scroll" style={themed($screen)}>
      {/* Header: Brand and Language Selector */}
      <View style={[themed($header), { paddingHorizontal: spacing.md, paddingTop: spacing.md }]}>
        <Text tx="exploreScreen:brandName" weight="bold" size="xl" style={themed($primaryText)} />
      </View>

      {/* Tagline */}
      <View style={themed($tagline)}>
        <Text tx="exploreScreen:tagline" weight="semiBold" size="xxl" style={$taglineText} />
      </View>

      {/* Search Input */}
      <View style={[$searchContainer, { paddingHorizontal: spacing.md, marginBottom: spacing.lg }]}>
        <TextField
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTx="exploreScreen:searchPlaceholder"
          containerStyle={$searchInput}
          inputWrapperStyle={themed($searchInputWrapper)}
          style={themed($searchInputText)}
          RightAccessory={() => (
            <View style={themed($searchButton)}>
              <Search size={20} color={colors.palette.neutral100} />
            </View>
          )}
        />
      </View>

      {!searchQuery && (
        <>
          {/* Featured Cities Section */}
          <View
            style={[$sectionHeader, { paddingHorizontal: spacing.md, marginBottom: spacing.sm }]}
          >
            <Text tx="exploreScreen:featuredDestinations" weight="bold" size="lg" />
          </View>
          {isLoading ? (
            <FlatList
              horizontal
              data={Array.from({ length: 5 })}
              keyExtractor={(_, index) => `skeleton-city-${index}`}
              renderItem={() => <CityCardSkeleton />}
              contentContainerStyle={$horizontalList}
              showsHorizontalScrollIndicator={false}
            />
          ) : (
            <FlatList
              horizontal
              data={cities}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => <CityCard city={item} />}
              contentContainerStyle={$horizontalList}
              showsHorizontalScrollIndicator={false}
            />
          )}

          {/* Most Popular Tours Section */}
          <View
            style={[
              $sectionHeader,
              { paddingHorizontal: spacing.md, marginBottom: spacing.sm, marginTop: spacing.lg },
            ]}
          >
            <Text tx="exploreScreen:mostPopularTours" weight="bold" size="lg" />
          </View>
          {isLoading ? (
            <FlatList
              horizontal
              data={Array.from({ length: 5 })}
              keyExtractor={(_, index) => `skeleton-tour-${index}`}
              renderItem={() => <TourCardSkeleton variant="vertical" />}
              contentContainerStyle={$horizontalList}
              showsHorizontalScrollIndicator={false}
            />
          ) : (
            <FlatList
              horizontal
              data={popularTours}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => <TourCard tour={item} />}
              contentContainerStyle={$horizontalList}
              showsHorizontalScrollIndicator={false}
            />
          )}

          {/* FAQ Section */}
          <View
            style={[
              $sectionHeader,
              { paddingHorizontal: spacing.md, marginTop: spacing.lg, marginBottom: spacing.sm },
            ]}
          >
            <Text tx="exploreScreen:faqTitle" weight="bold" size="lg" />
          </View>
          <View
            style={[
              themed($faqContainer),
              { paddingHorizontal: spacing.md, marginBottom: spacing.lg },
            ]}
          >
            {faqs.map((faq) => {
              const isExpanded = expandedFaqId === faq.id
              return (
                <Pressable key={faq.id} onPress={() => toggleFaq(faq.id)} style={themed($faqItem)}>
                  <View style={$faqHeader}>
                    <Text tx={faq.questionTx} weight="semiBold" size="md" style={$faqQuestion} />
                    {isExpanded ? (
                      <ChevronUp size={20} color={colors.textDim} />
                    ) : (
                      <ChevronDown size={20} color={colors.textDim} />
                    )}
                  </View>
                  {isExpanded && (
                    <View style={$faqAnswer}>
                      <Text
                        tx={faq.answerTx}
                        size="sm"
                        style={[$faqAnswerText, themed($textDimColor)]}
                      />
                    </View>
                  )}
                </Pressable>
              )
            })}
          </View>
        </>
      )}

      {searchQuery && (
        <View style={[$searchResults, { paddingHorizontal: spacing.md }]}>
          {filteredCities.length > 0 && (
            <View style={$searchSection}>
              <Text
                tx="exploreScreen:cities"
                weight="semiBold"
                size="md"
                style={$searchSectionTitle}
              />
              {filteredCities.map((city) => (
                <Pressable
                  key={city.id}
                  onPress={() => router.push(`/(tabs)/explore/city/${city.id}`)}
                  style={themed($searchItem)}
                >
                  <Text text={city.canonical_name} size="md" />
                </Pressable>
              ))}
            </View>
          )}
          {filteredTours.length > 0 && (
            <View style={$searchSection}>
              <Text
                tx="exploreScreen:tours"
                weight="semiBold"
                size="md"
                style={$searchSectionTitle}
              />
              {filteredTours.map((tour) => (
                <Pressable
                  key={tour.id}
                  onPress={() => router.push(`/(tabs)/explore/tour/${tour.id}`)}
                  style={themed($searchItem)}
                >
                  <Text text={tour.name} size="md" />
                </Pressable>
              ))}
            </View>
          )}
          {filteredCities.length === 0 && filteredTours.length === 0 && (
            <View style={$emptySearch}>
              <Text tx="exploreScreen:noResults" size="md" style={themed($textDimColor)} />
            </View>
          )}
        </View>
      )}
    </Screen>
  )
}

const $screen: ThemedStyle<ViewStyle> = () => ({
  flex: 1,
})

const $header: ThemedStyle<ViewStyle> = () => ({
  alignItems: "center",
  flexDirection: "row",
  justifyContent: "space-between",
  paddingBottom: 16,
})

const $primaryText: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.primary,
})

const $textDimColor: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.textDim,
})

const $tagline: ThemedStyle<ViewStyle> = (theme) => ({
  paddingHorizontal: theme.spacing.md,
  paddingBottom: theme.spacing.md,
})

const $taglineText: TextStyle = {
  lineHeight: 40,
}

const $searchContainer: ViewStyle = {
  alignItems: "center",
  flexDirection: "row",
  gap: 12,
}

const $searchInput: ViewStyle = {
  flex: 1,
}

const $searchInputWrapper: ThemedStyle<ViewStyle> = () => ({
  borderRadius: 12,
})

const $searchInputText: ThemedStyle<TextStyle> = () => ({
  textAlignVertical: "center",
  marginVertical: 0,
  height: "100%",
})

const $searchButton: ThemedStyle<ViewStyle> = (theme) => ({
  alignItems: "center",
  borderRadius: 12,
  justifyContent: "center",
  backgroundColor: theme.colors.primary,
  padding: 12,
  margin: 8,
})

const $sectionHeader: ViewStyle = {
  marginBottom: 12,
}

const $horizontalList: ViewStyle = {
  gap: 8,
  paddingBottom: 20,
  paddingHorizontal: 16,
}

const $faqContainer: ThemedStyle<ViewStyle> = () => ({
  marginBottom: 32,
})

const $faqItem: ThemedStyle<ViewStyle> = (theme) => ({
  borderRadius: 12,
  borderWidth: 1,
  marginBottom: 12,
  overflow: "hidden",
  backgroundColor: theme.colors.palette.neutral200,
  borderColor: theme.colors.border,
})

const $faqHeader: ViewStyle = {
  alignItems: "center",
  flexDirection: "row",
  justifyContent: "space-between",
  padding: 16,
}

const $faqQuestion: TextStyle = {
  flex: 1,
  marginRight: 12,
}

const $faqAnswer: ViewStyle = {
  paddingBottom: 16,
  paddingHorizontal: 16,
}

const $faqAnswerText: TextStyle = {
  lineHeight: 20,
}

const $searchResults: ViewStyle = {
  paddingBottom: 20,
}

const $searchSection: ViewStyle = {
  marginBottom: 24,
}

const $searchSectionTitle: TextStyle = {
  marginBottom: 12,
}

const $searchItem: ThemedStyle<ViewStyle> = (theme) => ({
  borderBottomWidth: 1,
  borderBottomColor: theme.colors.border,
  paddingVertical: 12,
})

const $emptySearch: ViewStyle = {
  alignItems: "center",
  paddingVertical: 40,
}
