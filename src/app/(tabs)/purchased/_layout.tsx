import { Stack } from "expo-router"

/**
 * Purchased Stack Layout
 * Stack navigator for purchased-related screens (city and tour details)
 * These screens are nested inside the tabs, so tabs remain visible
 */
export default function PurchasedLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    />
  )
}

