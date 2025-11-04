import { useState } from "react"
import { View, Pressable, FlatList, type ViewStyle, type TextStyle } from "react-native"
import { useRouter } from "expo-router"
import { ChevronDown, ChevronUp, Globe, Search } from "lucide-react-native"

import { CityCard } from "@/components/CityCard"
import { Screen } from "@/components/Screen"
import { Text } from "@/components/Text"
import { TextField } from "@/components/TextField"
import { TourCard } from "@/components/TourCard"
import { useTourStore } from "@/stores/useTourStore"
import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"

/**
 * Explore Screen - Discovery Interface
 */
export default function ExploreScreen() {
  const router = useRouter()
  const { theme, themed } = useAppTheme()
  const { colors, spacing } = theme
  const cities = useTourStore((state) => state.cities)
  const tours = useTourStore((state) => state.tours)
  const [searchQuery, setSearchQuery] = useState("")
  const [expandedFaqId, setExpandedFaqId] = useState<string | null>(null)

  // FAQ data
  const faqs = [
    {
      id: "1",
      question: "How do audio tours work?",
      answer:
        "Roamway audio tours guide you through destinations using GPS-based navigation. Each tour includes multiple points of interest with audio commentary that plays automatically as you arrive at each location.",
    },
    {
      id: "2",
      question: "Do I need an internet connection?",
      answer:
        "You can download tours for offline use. Once downloaded, tours work completely offline, perfect for traveling without data plans.",
    },
    {
      id: "3",
      question: "Are the tours available in multiple languages?",
      answer:
        "Yes! Most tours support multiple languages. Select your preferred language when starting a tour. Available languages vary by tour.",
    },
    {
      id: "4",
      question: "What is the difference between free and premium tours?",
      answer:
        "Free tours give you access to basic content. Premium tours include exclusive content, detailed historical context, and additional points of interest. You can upgrade to premium within the app.",
    },
    {
      id: "5",
      question: "Can I pause and resume a tour?",
      answer:
        "Absolutely! You can pause at any time and resume later. Your progress is automatically saved, so you can continue from where you left off.",
    },
  ]

  const toggleFaq = (faqId: string) => {
    setExpandedFaqId(expandedFaqId === faqId ? null : faqId)
  }

  // Get most popular tours (sorted by rating)
  const popularTours = [...tours].sort((a, b) => b.rating - a.rating).slice(0, 10)

  // Filter cities and tours based on search
  const filteredCities = cities.filter(
    (city) =>
      city.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      city.country.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  const filteredTours = tours.filter(
    (tour) =>
      tour.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tour.summary?.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <Screen preset="scroll" style={themed($screen)}>
      {/* Header: Brand and Language Selector */}
      <View style={[themed($header), { paddingHorizontal: spacing.md, paddingTop: spacing.md }]}>
        <Text text="Roamway" weight="bold" size="xl" style={themed($primaryText)} />
        <Pressable style={$languageButton}>
          <Globe size={18} color={colors.text} />
          <Text text="English" size="sm" style={[$languageText, themed($textColor)]} />
          <ChevronDown size={16} color={colors.text} />
        </Pressable>
      </View>

      {/* Tagline */}
      <View style={[$tagline, { paddingHorizontal: spacing.md, paddingBottom: spacing.md }]}>
        <Text
          text="The world's best audio tours are here."
          weight="semiBold"
          size="xxl"
          style={$taglineText}
        />
      </View>

      {/* Search Input */}
      <View style={[$searchContainer, { paddingHorizontal: spacing.md, marginBottom: spacing.lg }]}>
        <TextField
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="Search places and activities"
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
            <Text text="Featured destinations" weight="bold" size="lg" />
          </View>
          <FlatList
            horizontal
            data={cities}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <CityCard city={item} />}
            contentContainerStyle={$horizontalList}
            showsHorizontalScrollIndicator={false}
          />

          {/* Most Popular Tours Section */}
          <View
            style={[
              $sectionHeader,
              { paddingHorizontal: spacing.md, marginBottom: spacing.sm, marginTop: spacing.lg },
            ]}
          >
            <Text text="Most popular tours" weight="bold" size="lg" />
          </View>
          <FlatList
            horizontal
            data={popularTours}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => <TourCard tour={item} />}
            contentContainerStyle={$horizontalList}
            showsHorizontalScrollIndicator={false}
          />

          {/* FAQ Section */}
          <View
            style={[
              $sectionHeader,
              { paddingHorizontal: spacing.md, marginTop: spacing.lg, marginBottom: spacing.sm },
            ]}
          >
            <Text text="Frequently Asked Questions" weight="bold" size="lg" />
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
                    <Text text={faq.question} weight="semiBold" size="md" style={$faqQuestion} />
                    {isExpanded ? (
                      <ChevronUp size={20} color={colors.textDim} />
                    ) : (
                      <ChevronDown size={20} color={colors.textDim} />
                    )}
                  </View>
                  {isExpanded && (
                    <View style={$faqAnswer}>
                      <Text
                        text={faq.answer}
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
              <Text text="Cities" weight="semiBold" size="md" style={$searchSectionTitle} />
              {filteredCities.map((city) => (
                <Pressable
                  key={city.id}
                  onPress={() => router.push(`/(tabs)/(explore)/city/${city.id}`)}
                  style={themed($searchItem)}
                >
                  <Text text={city.name} size="md" />
                </Pressable>
              ))}
            </View>
          )}
          {filteredTours.length > 0 && (
            <View style={$searchSection}>
              <Text text="Tours" weight="semiBold" size="md" style={$searchSectionTitle} />
              {filteredTours.map((tour) => (
                <Pressable
                  key={tour.id}
                  onPress={() => router.push(`/(tabs)/(explore)/tour/${tour.id}`)}
                  style={themed($searchItem)}
                >
                  <Text text={tour.title} size="md" />
                </Pressable>
              ))}
            </View>
          )}
          {filteredCities.length === 0 && filteredTours.length === 0 && (
            <View style={$emptySearch}>
              <Text text="No results found" size="md" style={themed($textDimColor)} />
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

const $languageButton: ViewStyle = {
  alignItems: "center",
  flexDirection: "row",
  gap: 6,
  paddingHorizontal: 12,
  paddingVertical: 6,
}

const $languageText: TextStyle = {
  marginHorizontal: 4,
}

const $primaryText: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.primary,
})

const $textColor: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.text,
})

const $textDimColor: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.textDim,
})

const $tagline: ViewStyle = {
  paddingBottom: 20,
  paddingTop: 16,
}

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
