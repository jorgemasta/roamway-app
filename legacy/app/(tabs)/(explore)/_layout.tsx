import { Stack } from 'expo-router';

/**
 * Explore Stack Layout
 * Stack navigator for explore-related screens (city and tour details)
 * These screens are nested inside the tabs, so tabs remain visible
 */
export default function ExploreLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    />
  );
}

