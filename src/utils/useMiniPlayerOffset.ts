import { useActiveTrack } from "react-native-track-player"

import { MINI_PLAYER_HEIGHT } from "@/components/MiniPlayer"

/**
 * Hook to get the bottom offset needed for content when mini player is visible.
 *
 * @returns The height of the mini player when visible, or 0 when hidden
 */
export function useMiniPlayerOffset(): number {
  const activeTrack = useActiveTrack()

  // Return the height if there's an active track (mini player is visible)
  return activeTrack ? MINI_PLAYER_HEIGHT : 0
}
