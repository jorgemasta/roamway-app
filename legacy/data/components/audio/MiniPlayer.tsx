import { Animated } from 'react-native';
import { Box } from '@/components/ui/box';
import { Text } from '@/components/ui/text';
import { Pressable } from '@/components/ui/pressable';
import { useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAudioStore } from '@/store/audio-store';
import { useTourStore } from '@/store/tour-store';
import { Play, Pause } from 'lucide-react-native';
import { audioPlayer } from '@/services/audio-player-service';
import { useEffect, useRef } from 'react';

/**
 * Mini Player Component
 * Floating player bar above tabs (Spotify/YouTube Music style)
 */
export default function MiniPlayer() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const currentPoiId = useAudioStore((state) => state.currentPoiId);
  const currentTourId = useAudioStore((state) => state.currentTourId);
  const isPlaying = useAudioStore((state) => state.isPlaying);
  const isMiniPlayerVisible = useAudioStore((state) => state.isMiniPlayerVisible);

  const getPoiById = useTourStore((state) => state.getPoiById);
  const getTourById = useTourStore((state) => state.getTourById);

  const slideAnim = useRef(new Animated.Value(0)).current;

  const poi = currentPoiId ? getPoiById(currentPoiId) : null;
  const tour = currentTourId ? getTourById(currentTourId) : null;

  // Animate slide in/out
  useEffect(() => {
    const shouldShow = isMiniPlayerVisible && currentPoiId !== null;
    Animated.timing(slideAnim, {
      toValue: shouldShow ? 1 : 0,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [isMiniPlayerVisible, currentPoiId, slideAnim]);

  const handleTogglePress = async () => {
    if (isPlaying) {
      await audioPlayer.pause();
    } else {
      await audioPlayer.play();
    }
  };

  const handlePress = () => {
    if (currentTourId) {
      router.push(`/(tabs)/(explore)/tour/${currentTourId}`);
    }
  };

  // Don't render if not visible
  if (!isMiniPlayerVisible || !currentPoiId || !poi || !tour) {
    return null;
  }

  const translateY = slideAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [100, 0],
  });

  // Tab bar height + safe area bottom
  const tabBarHeight = 60 + Math.max(insets.bottom, 8);
  const miniPlayerBottom = tabBarHeight;

  return (
    <Animated.View
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        zIndex: 1000,
        bottom: miniPlayerBottom,
        transform: [{ translateY }],
        backgroundColor: '#FFFFFF',
        borderTopWidth: 1,
        borderTopColor: '#E5E7EB',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 8,
      }}
    >
      <Pressable
        className="flex-row items-center px-4 py-3"
        onPress={handlePress}
      >
        {/* Thumbnail/Image */}
        {poi.imageUrl ? (
          <Box className="mr-3">
            <Box className="w-12 h-12 rounded-lg bg-gray-100 justify-center items-center" />
            {/* TODO: Use expo-image or Image component when images are available */}
          </Box>
        ) : (
          <Box className="w-12 h-12 rounded-lg bg-gray-100 justify-center items-center">
            <Box className="w-6 h-6 rounded bg-gray-300" />
          </Box>
        )}

        {/* Info */}
        <Box className="flex-1 mr-3">
          <Text className="text-base font-semibold text-gray-900 mb-0.5" numberOfLines={1}>
            {poi.title}
          </Text>
          <Text className="text-sm text-gray-600" numberOfLines={1}>
            {tour.title}
          </Text>
        </Box>

        {/* Controls */}
        <Pressable
          className="w-10 h-10 rounded-full bg-primary-500 justify-center items-center"
          onPress={handleTogglePress}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          {isPlaying ? (
            <Pause size={20} color="#FFFFFF" />
          ) : (
            <Play size={20} color="#FFFFFF" />
          )}
        </Pressable>
      </Pressable>
    </Animated.View>
  );
}


