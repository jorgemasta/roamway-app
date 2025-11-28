import { create } from "zustand"
import { persist, createJSONStorage } from "zustand/middleware"
import { save, load, remove } from "@/utils/storage"

/**
 * Local user progress types (not related to database schema)
 */
export interface UserProgress {
  [tourId: string]: TourProgress | string[] | undefined
  favoriteTourIds?: string[] // List of favorite tour IDs
}

export interface TourProgress {
  visitedPoiIds: string[] // POIs marked as visited
  localOrderPoiIds?: string[] // Custom user-defined order (overrides defaultPoiOrder)
  lastPlayedPoiId?: string // Last POI that was playing
  lastPositionSecByPoi?: Record<string, number> // Playback position per POI
  downloaded?: boolean // Whether this tour is downloaded for offline
}

export interface AppSettings {
  language: "en" | "es"
  defaultPlaybackSpeed: PlaybackSpeed
  autoAdvanceToNext: boolean // Auto-play next POI when current finishes
  downloadQuality: "standard" | "high"
  theme: "light" | "dark" | "auto"
}

export type PlaybackSpeed = 1.0 | 1.25 | 1.5 | 2.0

interface UserProgressStore {
  progress: UserProgress
  settings: AppSettings
  loadProgress: () => Promise<void>
  loadSettings: () => Promise<void>
  markPoiVisited: (tourId: string, poiId: string, visited: boolean) => void
  isPoiVisited: (tourId: string, poiId: string) => boolean
  getVisitedCount: (tourId: string) => number
  getTourProgress: (tourId: string) => TourProgress | undefined
  setCustomPoiOrder: (tourId: string, order: string[]) => void
  getCustomPoiOrder: (tourId: string) => string[] | undefined
  setLastPlayedPoi: (tourId: string, poiId: string, positionSec: number) => void
  toggleFavorite: (tourId: string) => void
  isFavorite: (tourId: string) => boolean
  updateSettings: (newSettings: Partial<AppSettings>) => void
  resetProgress: () => Promise<void>
}

const defaultSettings: AppSettings = {
  language: "en",
  defaultPlaybackSpeed: 1.0,
  autoAdvanceToNext: true,
  downloadQuality: "standard",
  theme: "auto",
}

export const useUserProgressStore = create<UserProgressStore>()(
  persist(
    (set, get) => ({
      progress: {},
      settings: defaultSettings,

      loadProgress: async () => {
        const saved = load<UserProgress>("roamway.progress")
        if (saved) {
          set({ progress: saved })
        }
      },

      loadSettings: async () => {
        const saved = load<AppSettings>("roamway.settings")
        if (saved) {
          set({ settings: saved })
        } else {
          set({ settings: defaultSettings })
        }
      },

      markPoiVisited: (tourId: string, poiId: string, visited: boolean) => {
        set((state) => {
          const tourProgress = state.progress[tourId] || {
            visitedPoiIds: [],
          }
          let visitedPoiIds = [...(tourProgress.visitedPoiIds || [])]

          if (visited) {
            if (!visitedPoiIds.includes(poiId)) {
              visitedPoiIds.push(poiId)
            }
          } else {
            visitedPoiIds = visitedPoiIds.filter((id) => id !== poiId)
          }

          return {
            progress: {
              ...state.progress,
              [tourId]: {
                ...tourProgress,
                visitedPoiIds,
              },
            },
          }
        })
      },

      isPoiVisited: (tourId: string, poiId: string) => {
        const tourProgress = get().progress[tourId]
        return tourProgress?.visitedPoiIds?.includes(poiId) ?? false
      },

      getVisitedCount: (tourId: string) => {
        const tourProgress = get().progress[tourId]
        return tourProgress?.visitedPoiIds?.length ?? 0
      },

      getTourProgress: (tourId: string) => {
        return get().progress[tourId]
      },

      setCustomPoiOrder: (tourId: string, order: string[]) => {
        set((state) => {
          const tourProgress = state.progress[tourId] || {
            visitedPoiIds: [],
          }
          return {
            progress: {
              ...state.progress,
              [tourId]: {
                ...tourProgress,
                localOrderPoiIds: order,
              },
            },
          }
        })
      },

      getCustomPoiOrder: (tourId: string) => {
        const tourProgress = get().progress[tourId]
        return tourProgress?.localOrderPoiIds
      },

      setLastPlayedPoi: (tourId: string, poiId: string, positionSec: number) => {
        set((state) => {
          const tourProgress = state.progress[tourId] || {
            visitedPoiIds: [],
          }
          const lastPositionSecByPoi = {
            ...(tourProgress.lastPositionSecByPoi || {}),
            [poiId]: positionSec,
          }
          return {
            progress: {
              ...state.progress,
              [tourId]: {
                ...tourProgress,
                lastPlayedPoiId: poiId,
                lastPositionSecByPoi,
              },
            },
          }
        })
      },

      toggleFavorite: (tourId: string) => {
        set((state) => {
          const favoriteTourIds = state.progress.favoriteTourIds || []
          const isFavorite = favoriteTourIds.includes(tourId)
          const newFavorites = isFavorite
            ? favoriteTourIds.filter((id) => id !== tourId)
            : [...favoriteTourIds, tourId]
          return {
            progress: {
              ...state.progress,
              favoriteTourIds: newFavorites,
            },
          }
        })
      },

      isFavorite: (tourId: string) => {
        const favoriteTourIds = get().progress.favoriteTourIds || []
        return favoriteTourIds.includes(tourId)
      },

      updateSettings: (newSettings: Partial<AppSettings>) => {
        set((state) => ({
          settings: {
            ...state.settings,
            ...newSettings,
          },
        }))
      },

      resetProgress: async () => {
        remove("roamway.progress")
        set({ progress: {} })
      },
    }),
    {
      name: "roamway-store",
      storage: createJSONStorage(() => ({
        getItem: (name: string): string | null => {
          const value = load(name)
          return value ? JSON.stringify(value) : null
        },
        setItem: (name: string, value: string): void => {
          save(name, JSON.parse(value))
        },
        removeItem: (name: string): void => {
          remove(name)
        },
      })),
      partialize: (state) => ({
        progress: state.progress,
        settings: state.settings,
      }),
    }
  )
)

