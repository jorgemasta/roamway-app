import { useUserProgressStore } from '@/store/user-progress-store';
import { Tour } from '@/types/models';
import { Box } from '@/components/ui/box';
import { Text } from '@/components/ui/text';
import { Pressable } from '@/components/ui/pressable';
import { useRouter } from 'expo-router';
import { Clock, Heart, Star } from 'lucide-react-native';
import { GestureResponderEvent, Image } from 'react-native';

const TOUR_CARD_WIDTH = 240;
const TOTAL_STARS = 5;

interface TourCardProps {
  tour: Tour;
}

const formatDuration = (minutes: number): string => {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours > 0) {
    return mins > 0 ? `${hours}h ${mins}m` : `${hours}h`;
  }
  return `${mins}m`;
};

const formatReviewCount = (count?: number): string => {
  if (!count) return '';
  if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}K`;
  }
  return count.toString();
};

const StarRating = ({ rating, reviewCount }: { rating: number; reviewCount?: number }) => {
  const fullStars = Math.floor(rating);
  const hasPartialStar = rating % 1 !== 0;
  const partialStarFill = rating % 1;
  const secondaryColor = '#1a2c49'; // secondary800

  return (
    <Box className="flex-row items-center gap-1.5">
      <Box className="flex-row items-center gap-0.5">
        {Array.from({ length: TOTAL_STARS }, (_, index) => {
          const starIndex = index + 1;
          const isFull = starIndex <= fullStars;
          const isPartial = starIndex === fullStars + 1 && hasPartialStar;

          return (
            <Box key={starIndex} className="relative" style={{ width: 14, height: 14 }}>
              {/* Background star (outline) */}
              <Star
                size={14}
                color={secondaryColor}
                fill="none"
                strokeWidth={1.5}
              />
              {/* Filled star for full stars */}
              {isFull && (
                <Box className="absolute top-0 left-0 w-full h-full">
                  <Star size={14} color={secondaryColor} fill={secondaryColor} strokeWidth={0} />
                </Box>
              )}
              {/* Partial star fill */}
              {isPartial && (
                <Box
                  className="absolute top-0 left-0 h-full overflow-hidden"
                  style={{ width: `${partialStarFill * 100}%` }}
                >
                  <Star size={14} color={secondaryColor} fill={secondaryColor} strokeWidth={0} />
                </Box>
              )}
            </Box>
          );
        })}
        <Text className="text-sm text-secondary-800 ml-1">
          {rating.toFixed(1)}
        </Text>
      </Box>
      {reviewCount !== undefined && reviewCount > 0 && (
        <Text className="text-sm text-gray-600 ml-1">
          ({formatReviewCount(reviewCount)})
        </Text>
      )}
    </Box>
  );
};

export function TourCard({ tour }: TourCardProps) {
  const router = useRouter();
  const isFavorite = useUserProgressStore((state) => state.isFavorite(tour.id));
  const toggleFavorite = useUserProgressStore((state) => state.toggleFavorite);

  const handleFavoritePress = (e: GestureResponderEvent) => {
    e.stopPropagation();
    toggleFavorite(tour.id);
  };

  return (
    <Pressable
      onPress={() => router.push(`/(tabs)/(explore)/tour/${tour.id}`)}
      className="overflow-hidden mr-2 bg-white border border-gray-200 rounded-2xl"
      style={{ width: TOUR_CARD_WIDTH }}
    >
      <Box className="relative w-full" style={{ height: 140 }}>
        <Image
          source={{ uri: tour.coverUrl || '' }}
          style={{ width: '100%', height: 140, borderTopLeftRadius: 16, borderTopRightRadius: 16 }}
        />
        <Pressable
          onPress={handleFavoritePress}
          className="absolute top-2 right-2 z-10"
        >
          <Box
            className="w-8 h-8 rounded-full justify-center items-center bg-white/90"
            style={{
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 3,
              elevation: 3,
            }}
          >
            <Heart
              size={18}
              color={isFavorite ? '#EF4444' : '#111827'}
              fill={isFavorite ? '#EF4444' : 'none'}
              strokeWidth={2}
            />
          </Box>
        </Pressable>
      </Box>
      <Box className="p-3">
        <Text
          className="text-base font-semibold text-gray-900 mb-2"
          numberOfLines={1}
        >
          {tour.title}
        </Text>
        <Box className="flex-row justify-between items-center">
          <StarRating rating={tour.rating} reviewCount={tour.reviewCount} />
          <Box className="flex-row items-center gap-1">
            <Clock size={14} color="#6B7280" />
            <Text className="text-sm text-gray-600">
              {formatDuration(tour.durationMin)}
            </Text>
          </Box>
        </Box>
      </Box>
    </Pressable>
  );
}
