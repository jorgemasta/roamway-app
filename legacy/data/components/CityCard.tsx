import { City } from '@/types/models';
import { Box } from '@/components/ui/box';
import { Text } from '@/components/ui/text';
import { Pressable } from '@/components/ui/pressable';
import { useRouter } from 'expo-router';
import { ImageBackground } from 'react-native';

const CITY_CARD_WIDTH = 180;
const CITY_CARD_HEIGHT = 240; // 4:3 ratio (width:height = 3:4 for vertical)

interface CityCardProps {
  city: City;
}

export function CityCard({ city }: CityCardProps) {
  const router = useRouter();

  return (
    <Pressable
      onPress={() => router.push(`/(tabs)/(explore)/city/${city.id}`)}
      className="overflow-hidden mr-2 rounded-2xl"
      style={{
        width: CITY_CARD_WIDTH,
        height: CITY_CARD_HEIGHT,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
      }}
    >
      <ImageBackground
        source={{ uri: city.coverUrl || '' }}
        style={{ width: '100%', height: '100%' }}
        imageStyle={{ borderRadius: 16 }}
      >
        <Box
          className="absolute top-3 left-3 bg-secondary-800 p-2 rounded-sm"
          style={{ borderBottomLeftRadius: 0 }}
        >
          <Text
            className="text-sm font-bold text-white capitalize"
            style={{ letterSpacing: 0.5 }}
          >
            {city.name.toUpperCase()}
          </Text>
        </Box>
      </ImageBackground>
    </Pressable>
  );
}

