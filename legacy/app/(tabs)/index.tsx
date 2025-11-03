import { CityCard } from '@/components/CityCard';
import { TourCard } from '@/components/TourCard';
import { Box } from '@/components/ui/box';
import { Input, InputField } from '@/components/ui/input';
import { Pressable } from '@/components/ui/pressable';
import { SafeAreaView } from '@/components/ui/safe-area-view';
import { ScrollView } from '@/components/ui/scroll-view';
import { Text } from '@/components/ui/text';
import { useTourStore } from '@/store/tour-store';
import { useRouter } from 'expo-router';
import { ChevronDown, ChevronUp, Globe, Search } from 'lucide-react-native';
import { useState } from 'react';

/**
 * Home Screen - Discovery Interface
 */
export default function HomeScreen() {
  const router = useRouter();
  const cities = useTourStore((state) => state.cities);
  const tours = useTourStore((state) => state.tours);
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedFaqId, setExpandedFaqId] = useState<string | null>(null);

  // FAQ data
  const faqs = [
    {
      id: '1',
      question: 'How do audio tours work?',
      answer: 'Roamway audio tours guide you through destinations using GPS-based navigation. Each tour includes multiple points of interest with audio commentary that plays automatically as you arrive at each location.',
    },
    {
      id: '2',
      question: 'Do I need an internet connection?',
      answer: 'You can download tours for offline use. Once downloaded, tours work completely offline, perfect for traveling without data plans.',
    },
    {
      id: '3',
      question: 'Are the tours available in multiple languages?',
      answer: 'Yes! Most tours support multiple languages. Select your preferred language when starting a tour. Available languages vary by tour.',
    },
    {
      id: '4',
      question: 'What is the difference between free and premium tours?',
      answer: 'Free tours give you access to basic content. Premium tours include exclusive content, detailed historical context, and additional points of interest. You can upgrade to premium within the app.',
    },
    {
      id: '5',
      question: 'Can I pause and resume a tour?',
      answer: 'Absolutely! You can pause at any time and resume later. Your progress is automatically saved, so you can continue from where you left off.',
    },
  ];

  const toggleFaq = (faqId: string) => {
    setExpandedFaqId(expandedFaqId === faqId ? null : faqId);
  };

  // Get most popular tours (sorted by rating)
  const popularTours = [...tours]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 10);

  // Filter cities and tours based on search
  const filteredCities = cities.filter(
    (city) =>
      city.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      city.country.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredTours = tours.filter(
    (tour) =>
      tour.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tour.summary?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <SafeAreaView className="flex-1 bg-white">
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header: Brand and Language Selector */}
        <Box className="flex-row justify-between items-center px-5 pt-3 pb-4">
          <Box className="flex-row items-center">
            <Text className="text-2xl font-bold text-primary-500">
              Roamway
            </Text>
          </Box>
          <Pressable className="flex-row items-center gap-1.5 px-3 py-1.5">
            <Globe size={18} color="#111827" />
            <Text className="text-sm text-gray-900 font-medium">
              English
            </Text>
            <ChevronDown size={16} color="#111827" />
          </Pressable>
        </Box>

        {/* Tagline */}
        <Box className="px-5 pb-5">
          <Text className="text-4xl font-semibold text-gray-900" style={{ lineHeight: 40 }}>
            The world&apos;s best audio tours are here.
          </Text>
        </Box>

        {/* Search Input */}
        <Box className="flex-row px-5 mb-6 gap-3">
          <Input className="flex-1 bg-gray-100 rounded-lg px-4 py-3.5">
            <InputField
              placeholder="Search places and activities"
              value={searchQuery}
              onChangeText={setSearchQuery}
              className="text-base text-gray-900"
              placeholderTextColor="#9CA3AF"
            />
          </Input>
          <Pressable className="bg-primary-500 rounded-lg w-12 h-12 justify-center items-center">
            <Search size={20} color="#FFFFFF" />
          </Pressable>
        </Box>

        {/* Featured Cities Section */}
        {!searchQuery && (
          <>
            <Box className="px-5 mb-4">
              <Text className="text-xl font-bold text-gray-900">
                Featured destinations
              </Text>
            </Box>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: 20, gap: 4 }}
              className="mb-8"
            >
              {cities.map((city) => (
                <CityCard key={city.id} city={city} />
              ))}
            </ScrollView>
          </>
        )}

        {/* Most Popular Tours Section */}
        {!searchQuery ? (
          <>
            <Box className="px-5 mb-4">
              <Text className="text-xl font-bold text-gray-900">
                Most popular tours
              </Text>
            </Box>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: 20, gap: 4 }}
              className="mb-8"
            >
              {popularTours.map((tour) => (
                <TourCard key={tour.id} tour={tour} />
              ))}
            </ScrollView>

            {/* FAQ Section */}
            <Box className="px-5 mb-4">
              <Text className="text-xl font-bold text-gray-900">
                Frequently Asked Questions
              </Text>
            </Box>
            <Box className="px-5 mb-8">
              {faqs.map((faq) => {
                const isExpanded = expandedFaqId === faq.id;
                return (
                  <Box
                    key={faq.id}
                    className="mb-3 bg-gray-50 rounded-lg overflow-hidden"
                  >
                    <Pressable
                      className="flex-row justify-between items-center p-4"
                      onPress={() => toggleFaq(faq.id)}
                    >
                      <Text className="flex-1 text-base font-semibold text-gray-900 mr-3">
                        {faq.question}
                      </Text>
                      {isExpanded ? (
                        <ChevronUp size={20} color="#6B7280" />
                      ) : (
                        <ChevronDown size={20} color="#6B7280" />
                      )}
                    </Pressable>
                    {isExpanded && (
                      <Box className="px-4 pb-4">
                        <Text className="text-sm text-gray-600" style={{ lineHeight: 20 }}>
                          {faq.answer}
                        </Text>
                      </Box>
                    )}
                  </Box>
                );
              })}
            </Box>
          </>
        ) : (
          <Box className="px-5">
            {filteredCities.length > 0 && (
              <Box className="mb-6">
                <Text className="text-lg font-semibold text-gray-900 mb-3">
                  Cities
                </Text>
                {filteredCities.map((city) => (
                  <Pressable
                    key={city.id}
                    className="py-3 border-b border-gray-200"
                    onPress={() => router.push(`/(tabs)/(explore)/city/${city.id}`)}
                  >
                    <Text className="text-base text-gray-900">
                      {city.name}
                    </Text>
                  </Pressable>
                ))}
              </Box>
            )}
            {filteredTours.length > 0 && (
              <Box className="mb-6">
                <Text className="text-lg font-semibold text-gray-900 mb-3">
                  Tours
                </Text>
                {filteredTours.map((tour) => (
                  <Pressable
                    key={tour.id}
                    className="py-3 border-b border-gray-200"
                    onPress={() => router.push(`/(tabs)/(explore)/tour/${tour.id}`)}
                  >
                    <Text className="text-base text-gray-900">
                      {tour.title}
                    </Text>
                  </Pressable>
                ))}
              </Box>
            )}
            {filteredCities.length === 0 && filteredTours.length === 0 && (
              <Box className="py-10 items-center">
                <Text className="text-base text-gray-600">
                  No results found
                </Text>
              </Box>
            )}
          </Box>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

