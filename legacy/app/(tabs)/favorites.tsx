import { View, Text, StyleSheet, SafeAreaView, FlatList, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useTourStore } from '@/store/tour-store';
import { Tour } from '@/types/models';
import { Heart, MapPin, Clock } from 'lucide-react-native';

/**
 * Favorites Screen - Shows user's favorited tours
 */
export default function FavoritesScreen() {
  const router = useRouter();
  const { tours, cities, getCityById } = useTourStore();

  // TODO: This will be replaced with actual favorites from user store
  // For now, showing empty state
  const favoriteTours: Tour[] = [];

  const renderTourItem = ({ item }: { item: Tour }) => {
    const city = getCityById(item.cityId);

    return (
      <TouchableOpacity
        style={styles.tourCard}
        onPress={() => router.push(`/(tabs)/(explore)/tour/${item.id}`)}
        activeOpacity={0.7}
      >
        <View style={styles.tourInfo}>
          <View style={styles.tourHeader}>
            <Text style={styles.tourTitle}>{item.title}</Text>
            {city && (
              <View style={styles.cityBadge}>
                <MapPin size={14} color="#FF5533" />
                <Text style={styles.cityName}>{city.name}</Text>
              </View>
            )}
          </View>
          <View style={styles.tourMeta}>
            <View style={styles.metaItem}>
              <Clock size={14} color="#6B7280" />
              <Text style={styles.metaText}>{item.durationMin} min</Text>
            </View>
            {item.premium && (
              <View style={styles.premiumBadge}>
                <Text style={styles.premiumText}>Premium</Text>
              </View>
            )}
          </View>
        </View>
        <Heart size={20} color="#FF5533" fill="#FF5533" />
      </TouchableOpacity>
    );
  };

  if (favoriteTours.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Favorites</Text>
        </View>

        <View style={styles.emptyState}>
          <Heart size={64} color="#D1D5DB" />
          <Text style={styles.emptyTitle}>No favorites yet</Text>
          <Text style={styles.emptyText}>
            Tap the heart icon on any tour{'\n'}to add it to your favorites
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Favorites</Text>
      </View>

      <FlatList
        data={favoriteTours}
        renderItem={renderTourItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#111827',
  },
  listContent: {
    padding: 20,
  },
  tourCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  tourInfo: {
    flex: 1,
  },
  tourHeader: {
    marginBottom: 8,
  },
  tourTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  cityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  cityName: {
    fontSize: 14,
    color: '#FF5533',
    marginLeft: 4,
    fontWeight: '500',
  },
  tourMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 16,
  },
  metaText: {
    fontSize: 14,
    color: '#6B7280',
    marginLeft: 4,
  },
  premiumBadge: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  premiumText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#FF5533',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    marginTop: 24,
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 16,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 24,
  },
});

