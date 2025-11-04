import { MINI_PLAYER_HEIGHT } from "@/components/MiniPlayer"
import { useAudioStore } from "@/stores/useAudioStore"

/**
 * Hook to get the bottom offset needed for content when mini player is visible.
 *
 * @returns The height of the mini player when visible, or 0 when hidden
 */
export function useMiniPlayerOffset(): number {
  const isMiniPlayerVisible = useAudioStore((state) => state.isMiniPlayerVisible)
  const currentPoiId = useAudioStore((state) => state.currentPoiId)

  // Return the height only if mini player is actually visible
  if (isMiniPlayerVisible && currentPoiId !== null) {
    return MINI_PLAYER_HEIGHT
  }

  return 0
}
