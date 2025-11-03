import { Tabs, useSegments } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Compass, Heart, ShoppingBag, User } from 'lucide-react-native';

export default function TabLayout() {
  const insets = useSafeAreaInsets();
  const segments = useSegments();

  // Check if we're in the explore stack (city or tour screens)
  const isInExploreStack = segments.some((segment) =>
    segment === 'city' || segment === 'tour' || segment === '(explore)'
  );

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: '#FF5533',
        tabBarInactiveTintColor: '#9CA3AF',
        headerShown: false,
        tabBarStyle: {
          paddingBottom: Math.max(insets.bottom, 8),
          paddingTop: 8,
          height: 60 + Math.max(insets.bottom, 8),
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Explore',
          tabBarIcon: ({ color, size, focused }) => (
            <Compass
              color={focused || isInExploreStack ? '#FF5533' : '#9CA3AF'}
              size={size}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="(explore)"
        options={{
          href: null, // Hide from tab bar
        }}
      />
      <Tabs.Screen
        name="favorites"
        options={{
          title: 'Favorites',
          tabBarIcon: ({ color, size }) => <Heart color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="purchased"
        options={{
          title: 'Purchased',
          tabBarIcon: ({ color, size }) => <ShoppingBag color={color} size={size} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, size }) => <User color={color} size={size} />,
        }}
      />
    </Tabs>
  );
}
