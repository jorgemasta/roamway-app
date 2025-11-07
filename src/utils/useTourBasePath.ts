import { useSegments } from "expo-router"

type NavigationContext = "explore" | "purchased" | "favorites"

export type BasePathTabs = "/(tabs)/explore" | "/(tabs)/purchased" | "/(tabs)/favorites"

const CONTEXT_MAP: Record<NavigationContext, BasePathTabs> = {
  explore: "/(tabs)/explore",
  purchased: "/(tabs)/purchased",
  favorites: "/(tabs)/favorites",
}

const CONTEXT_SEGMENTS: NavigationContext[] = ["purchased", "favorites", "explore"]

/**
 * Hook to get the base path for navigation based on current route segments
 * Returns the appropriate base path (explore, purchased, or favorites)
 */
export function useTourBasePath(): BasePathTabs {
  const segments = useSegments()

  // Find the first matching context from segments
  const context =
    CONTEXT_SEGMENTS.find((ctx) => segments.some((segment) => segment === ctx)) || "explore"

  return CONTEXT_MAP[context]
}
