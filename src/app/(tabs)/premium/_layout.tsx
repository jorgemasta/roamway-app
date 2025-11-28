import { Stack } from "expo-router"

/**
 * Premium Stack Layout
 * Stack navigator for premium-related screens (tour details)
 * These screens are nested inside the tabs, so tabs remain visible
 */
export default function PremiumLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    />
  )
}

