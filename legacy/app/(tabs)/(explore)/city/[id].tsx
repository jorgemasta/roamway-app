import { useTourStore } from '@/store/tour-store';
import { useUserProgressStore } from '@/store/user-progress-store';
import { Tour } from '@/types/models';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { ChevronLeft, Clock, Lock, MapPin } from 'lucide-react-native';
import { FlatList, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

/**
 * City Detail Screen - Shows tours for a selected city
 */
export default function CityDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  // Get the functions from the store
  const getCityById = useTourStore((state) => state.getCityById);
  const getToursByCity = useTourStore((state) => state.getToursByCity);
  const getVisitedCount = useUserProgressStore((state) => state.getVisitedCount);

  // Call the functions with the id
  const city = getCityById(id!);
  const tours = getToursByCity(id!);

  if (!city) {
    return (
      <View style={styles.container}>
        <Text>City not found</Text>
      </View>
    );
  }

  const renderTourItem = ({ item }: { item: Tour }) => {
    const visitedCount = getVisitedCount(item.id);
    const totalPois = item.defaultPoiOrder.length;
    const progress = totalPois > 0 ? (visitedCount / totalPois) * 100 : 0;

    return (
      <TouchableOpacity
        style={styles.tourCard}
        onPress={() => router.push(`/(tabs)/(explore)/tour/${item.id}`)}
        activeOpacity={0.7}
      >
        <View style={styles.tourHeader}>
          <View style={styles.tourTitleContainer}>
            <Text style={styles.tourTitle}>{item.title}</Text>
            {item.premium && (
              <View style={styles.premiumBadge}>
                <Lock size={12} color="#D946EF" />
                <Text style={styles.premiumText}>Premium</Text>
              </View>
            )}
          </View>

          {item.summary && (
            <Text style={styles.tourSummary} numberOfLines={2}>
              {item.summary}
            </Text>
          )}
        </View>

        <View style={styles.tourFooter}>
          <View style={styles.tourMeta}>
            <Clock size={16} color="#6B7280" />
            <Text style={styles.tourMetaText}>{item.durationMin} min</Text>

            <MapPin size={16} color="#6B7280" style={{ marginLeft: 12 }} />
            <Text style={styles.tourMetaText}>{totalPois} stops</Text>
          </View>

          {progress > 0 && (
            <View style={styles.progressContainer}>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: `${progress}%` }]} />
              </View>
              <Text style={styles.progressText}>
                {visitedCount}/{totalPois}
              </Text>
            </View>
          )}
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          title: city.name,
          headerBackTitle: 'Cities',
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()} style={{ marginLeft: 8 }}>
              <ChevronLeft size={24} color="#FF5533" />
            </TouchableOpacity>
          ),
        }}
      />

      <SafeAreaView style={styles.container}>
        <View style={styles.cityHeader}>
          <Text style={styles.cityName}>{city.name}</Text>
          <Text style={styles.cityCountry}>{city.country}</Text>
          {city.description && (
            <Text style={styles.cityDescription}>{city.description}</Text>
          )}
        </View>

        <View style={styles.toursSection}>
          <Text style={styles.sectionTitle}>Tours ({tours.length})</Text>

          <FlatList
            data={tours}
            renderItem={renderTourItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />
        </View>
      </SafeAreaView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  cityHeader: {
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  cityName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#111827',
  },
  cityCountry: {
    fontSize: 16,
    color: '#6B7280',
    marginTop: 4,
  },
  cityDescription: {
    fontSize: 14,
    color: '#6B7280',
    marginTop: 12,
    lineHeight: 20,
  },
  toursSection: {
    flex: 1,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
  },
  listContent: {
    paddingBottom: 20,
  },
  tourCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  tourHeader: {
    marginBottom: 12,
  },
  tourTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  tourTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    flex: 1,
  },
  premiumBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FAE8FF',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    marginLeft: 8,
  },
  premiumText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#D946EF',
    marginLeft: 4,
  },
  tourSummary: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
  },
  tourFooter: {
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    paddingTop: 12,
  },
  tourMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  tourMetaText: {
    fontSize: 14,
    color: '#6B7280',
    marginLeft: 6,
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressBar: {
    flex: 1,
    height: 6,
    backgroundColor: '#F3F4F6',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#FF5533',
    borderRadius: 3,
  },
  progressText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FF5533',
    marginLeft: 12,
  },
});

