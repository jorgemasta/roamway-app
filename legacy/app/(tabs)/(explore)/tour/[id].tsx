import { View, Text, StyleSheet, FlatList, TouchableOpacity, SafeAreaView, Alert } from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { useTourStore } from '@/store/tour-store';
import { useUserProgressStore } from '@/store/user-progress-store';
import { useAudioStore } from '@/store/audio-store';
import { POI } from '@/types/models';
import { Play, Clock, CheckCircle, Circle, Lock, ChevronLeft, MapPin } from 'lucide-react-native';
import { audioPlayer } from '@/services/audio-player-service';
import { openDirections } from '@/utils/map-linking';
import { useEffect, useState } from 'react';

/**
 * Tour Detail Screen - Shows POIs for a selected tour
 */
export default function TourDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const tour = useTourStore((state) => state.getTourById(id!));
  const getPoisByIds = useTourStore((state) => state.getPoisByIds);
  const getTourProgress = useUserProgressStore((state) => state.getTourProgress);
  const isPoiVisited = useUserProgressStore((state) => state.isPoiVisited);
  const markPoiVisited = useUserProgressStore((state) => state.markPoiVisited);
  const getCustomPoiOrder = useUserProgressStore((state) => state.getCustomPoiOrder);

  const [pois, setPois] = useState<POI[]>([]);

  useEffect(() => {
    if (tour) {
      // Get custom order or use default
      const customOrder = getCustomPoiOrder(tour.id);
      const order = customOrder || tour.defaultPoiOrder;
      const poisData = getPoisByIds(order);
      setPois(poisData);
    }
  }, [tour, getCustomPoiOrder]);

  if (!tour) {
    return (
      <View style={styles.container}>
        <Text>Tour not found</Text>
      </View>
    );
  }

  const tourProgress = getTourProgress(tour.id);
  const visitedCount = tourProgress?.visitedPoiIds.length || 0;
  const totalPois = pois.length;
  const progress = totalPois > 0 ? (visitedCount / totalPois) * 100 : 0;

  const handlePlayTour = async () => {
    try {
      // Find first unvisited POI or start from beginning
      const firstUnvisited = pois.find((poi) => !isPoiVisited(tour.id, poi.id));
      const startPoi = firstUnvisited || pois[0];

      await audioPlayer.playTour(tour.id, tour.title, pois, startPoi?.id);
      Alert.alert('Playing', `Started ${tour.title}`);
    } catch (error) {
      Alert.alert('Error', 'Failed to start playback');
      console.error(error);
    }
  };

  const handlePoiPress = async (poi: POI) => {
    // Check if premium and locked
    if (poi.premium) {
      Alert.alert(
        'Premium Content',
        'This POI requires a premium subscription',
        [
          { text: 'Maybe Later', style: 'cancel' },
          { text: 'View Plans', onPress: () => console.log('Show paywall') },
        ]
      );
      return;
    }

    try {
      await audioPlayer.playTour(tour.id, tour.title, pois, poi.id);
    } catch (error) {
      Alert.alert('Error', 'Failed to start playback');
    }
  };

  const handleToggleVisited = (poi: POI) => {
    const visited = isPoiVisited(tour.id, poi.id);
    markPoiVisited(tour.id, poi.id, !visited);
  };

  const handleOpenDirections = (poi: POI) => {
    if (poi.latitude && poi.longitude) {
      openDirections({
        latitude: poi.latitude,
        longitude: poi.longitude,
        label: poi.title,
        address: poi.address,
      });
    } else {
      Alert.alert('Location unavailable', 'No location data for this POI');
    }
  };

  const renderPoiItem = ({ item, index }: { item: POI; index: number }) => {
    const visited = isPoiVisited(tour.id, item.id);
    const minutes = Math.floor(item.durationSec / 60);
    const seconds = item.durationSec % 60;

    return (
      <View style={styles.poiCard}>
        <TouchableOpacity
          style={styles.poiMain}
          onPress={() => handlePoiPress(item)}
          activeOpacity={0.7}
        >
          <View style={styles.poiLeft}>
            <View style={styles.poiNumber}>
              <Text style={styles.poiNumberText}>{index + 1}</Text>
            </View>

            <View style={styles.poiContent}>
              <View style={styles.poiTitleRow}>
                <Text style={styles.poiTitle} numberOfLines={2}>
                  {item.title}
                </Text>
                {item.premium && (
                  <View style={styles.lockBadge}>
                    <Lock size={14} color="#D946EF" />
                  </View>
                )}
              </View>

              <View style={styles.poiMeta}>
                <Clock size={14} color="#9CA3AF" />
                <Text style={styles.poiDuration}>
                  {minutes}:{seconds.toString().padStart(2, '0')}
                </Text>

                {item.latitude && item.longitude && (
                  <TouchableOpacity
                    style={styles.mapButton}
                    onPress={() => handleOpenDirections(item)}
                  >
                    <MapPin size={14} color="#FF5533" />
                    <Text style={styles.mapButtonText}>Directions</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          </View>

          <TouchableOpacity
            style={styles.checkButton}
            onPress={() => handleToggleVisited(item)}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            {visited ? (
              <CheckCircle size={24} color="#10B981" />
            ) : (
              <Circle size={24} color="#D1D5DB" />
            )}
          </TouchableOpacity>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <>
      <Stack.Screen
        options={{
          headerShown: true,
          title: tour.title,
          headerBackTitle: 'Back',
          headerLeft: () => (
            <TouchableOpacity onPress={() => router.back()} style={{ marginLeft: 8 }}>
              <ChevronLeft size={24} color="#FF5533" />
            </TouchableOpacity>
          ),
        }}
      />

      <SafeAreaView style={styles.container}>
        {/* Tour Header */}
        <View style={styles.tourHeader}>
          <Text style={styles.tourTitle}>{tour.title}</Text>
          {tour.summary && <Text style={styles.tourSummary}>{tour.summary}</Text>}

          <View style={styles.tourStats}>
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{tour.durationMin}</Text>
              <Text style={styles.statLabel}>minutes</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{totalPois}</Text>
              <Text style={styles.statLabel}>stops</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statValue}>{visitedCount}</Text>
              <Text style={styles.statLabel}>visited</Text>
            </View>
          </View>

          {progress > 0 && (
            <View style={styles.progressBarContainer}>
              <View style={styles.progressBar}>
                <View style={[styles.progressFill, { width: `${progress}%` }]} />
              </View>
              <Text style={styles.progressText}>{Math.round(progress)}%</Text>
            </View>
          )}

          <TouchableOpacity style={styles.playButton} onPress={handlePlayTour}>
            <Play size={24} color="#FFFFFF" fill="#FFFFFF" />
            <Text style={styles.playButtonText}>Play Tour</Text>
          </TouchableOpacity>
        </View>

        {/* POIs List */}
        <View style={styles.poisSection}>
          <Text style={styles.sectionTitle}>Points of Interest</Text>

          <FlatList
            data={pois}
            renderItem={renderPoiItem}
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
  tourHeader: {
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  tourTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 8,
  },
  tourSummary: {
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 20,
    marginBottom: 16,
  },
  tourStats: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    marginBottom: 16,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FF5533',
  },
  statLabel: {
    fontSize: 12,
    color: '#6B7280',
    marginTop: 4,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#E5E7EB',
  },
  progressBarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  progressBar: {
    flex: 1,
    height: 8,
    backgroundColor: '#F3F4F6',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#FF5533',
    borderRadius: 4,
  },
  progressText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FF5533',
    marginLeft: 12,
    minWidth: 40,
  },
  playButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FF5533',
    padding: 16,
    borderRadius: 12,
  },
  playButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFFFFF',
    marginLeft: 8,
  },
  poisSection: {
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
  poiCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginBottom: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  poiMain: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  poiLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  poiNumber: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FFF5F3',
    alignItems: 'center',
    justifyContent: 'center',
  },
  poiNumberText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FF5533',
  },
  poiContent: {
    flex: 1,
    marginLeft: 12,
  },
  poiTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  poiTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
    flex: 1,
  },
  lockBadge: {
    marginLeft: 8,
    padding: 4,
    backgroundColor: '#FAE8FF',
    borderRadius: 6,
  },
  poiMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  poiDuration: {
    fontSize: 14,
    color: '#6B7280',
    marginLeft: 6,
  },
  mapButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    backgroundColor: '#FFF5F3',
    borderRadius: 6,
  },
  mapButtonText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#FF5533',
    marginLeft: 4,
  },
  checkButton: {
    padding: 8,
  },
});

