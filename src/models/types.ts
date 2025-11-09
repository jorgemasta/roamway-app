/**
 * Core data models for Roamway
 */

export interface City {
  id: string
  name: string
  country: string
  coverUrl?: string
  tourIds: string[]
  description?: string
}

export interface Tour {
  id: string
  cityId: string
  title: string
  summary?: string
  durationMin: number // Total duration in minutes
  defaultPoiOrder: string[] // Array of POI IDs in default order
  premium: boolean // true if the entire tour requires premium
  coverUrl?: string
  languageCodes: string[] // e.g., ["en", "es"]
  rating: number // Rating out of 5.0
  reviewCount?: number // Number of reviews
  price?: number // Price in EUR
  purchased?: boolean // Whether the tour has been purchased
  purchasedAt?: string // Date the tour was purchased
}

export interface POI {
  id: string
  tourId: string
  title: string
  summary?: string
  audioUrl: string // URL to audio file (will be CDN in production)
  durationSec: number // Duration in seconds
  imageUrl?: string
  transcript?: string // Optional text transcript
  latitude?: number // For map linking
  longitude?: number // For map linking
  address?: string // Human-readable address
}

/**
 * User progress and preferences stored locally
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

/**
 * Audio playback state
 */
export interface PlaybackState {
  isPlaying: boolean
  currentPoiId: string | null
  currentTourId: string | null
  positionSec: number
  durationSec: number
  speed: PlaybackSpeed
  queue: string[] // Array of POI IDs in playback order
  queueIndex: number // Current position in queue
}

export type PlaybackSpeed = 1.0 | 1.25 | 1.5 | 2.0

/**
 * App settings
 */
export interface AppSettings {
  language: "en" | "es"
  defaultPlaybackSpeed: PlaybackSpeed
  autoAdvanceToNext: boolean // Auto-play next POI when current finishes
  downloadQuality: "standard" | "high"
  theme: "light" | "dark" | "auto"
}

/**
 * Download status for tours
 */
export interface DownloadStatus {
  tourId: string
  status: "idle" | "downloading" | "completed" | "error"
  progress: number // 0-100
  totalSizeMB: number
  downloadedSizeMB: number
  error?: string
}
