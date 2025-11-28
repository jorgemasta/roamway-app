import { useSegments } from "expo-router"

type NavigationContext = "explore" | "premium" | "favorites"

export type BasePathTabs = "/(tabs)/explore" | "/(tabs)/premium" | "/(tabs)/favorites"

const CONTEXT_MAP: Record<NavigationContext, BasePathTabs> = {
  explore: "/(tabs)/explore",
  premium: "/(tabs)/premium",
  favorites: "/(tabs)/favorites",
}

const CONTEXT_SEGMENTS: NavigationContext[] = ["premium", "favorites", "explore"]

/**
 * Hook to get the base path for navigation based on current route segments
 * Returns the appropriate base path (explore, premium, or favorites)
 */
export function useTourBasePath(): BasePathTabs {
  const segments = useSegments()

  // Find the first matching context from segments
  const context =
    CONTEXT_SEGMENTS.find((ctx) => segments.some((segment) => segment === ctx)) || "explore"

  return CONTEXT_MAP[context]
}
