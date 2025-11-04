import { create } from "zustand"

import { PlaybackSpeed } from "@/models/types"

interface AudioStore {
  isPlaying: boolean
  currentPoiId: string | null
  currentTourId: string | null
  positionSec: number
  durationSec: number
  speed: PlaybackSpeed
  queue: string[]
  queueIndex: number
  isMiniPlayerVisible: boolean
  setPlaying: (isPlaying: boolean) => void
  setCurrentPoi: (poiId: string, tourId: string) => void
  setPosition: (position: number) => void
  setDuration: (duration: number) => void
  setSpeed: (speed: PlaybackSpeed) => void
  setQueue: (queue: string[], index: number) => void
  nextTrack: () => void
  previousTrack: () => void
  skipToQueueIndex: (index: number) => void
  toggleMiniPlayer: () => void
  showMiniPlayer: () => void
  hideMiniPlayer: () => void
  reset: () => void
}

const initialState = {
  isPlaying: false,
  currentPoiId: null,
  currentTourId: null,
  positionSec: 0,
  durationSec: 0,
  speed: 1.0 as PlaybackSpeed,
  queue: [],
  queueIndex: 0,
  isMiniPlayerVisible: false,
}

export const useAudioStore = create<AudioStore>((set) => ({
  ...initialState,

  setPlaying: (isPlaying: boolean) => set({ isPlaying }),

  setCurrentPoi: (poiId: string, tourId: string) =>
    set({ currentPoiId: poiId, currentTourId: tourId }),

  setPosition: (position: number) => set({ positionSec: position }),

  setDuration: (duration: number) => set({ durationSec: duration }),

  setSpeed: (speed: PlaybackSpeed) => set({ speed }),

  setQueue: (queue: string[], index: number) => set({ queue, queueIndex: index }),

  nextTrack: () =>
    set((state) => {
      const nextIndex = state.queueIndex + 1
      if (nextIndex < state.queue.length) {
        return { queueIndex: nextIndex }
      }
      return state
    }),

  previousTrack: () =>
    set((state) => {
      const prevIndex = state.queueIndex - 1
      if (prevIndex >= 0) {
        return { queueIndex: prevIndex }
      }
      return state
    }),

  skipToQueueIndex: (index: number) =>
    set((state) => {
      if (index >= 0 && index < state.queue.length) {
        return { queueIndex: index }
      }
      return state
    }),

  toggleMiniPlayer: () => set((state) => ({ isMiniPlayerVisible: !state.isMiniPlayerVisible })),

  showMiniPlayer: () => set({ isMiniPlayerVisible: true }),

  hideMiniPlayer: () => set({ isMiniPlayerVisible: false }),

  reset: () => set(initialState),
}))
