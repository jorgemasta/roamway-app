/**
 * Supabase query hooks and functions
 *
 * This file contains TanStack Query hooks and query functions for fetching
 * data from Supabase. These hooks provide caching, refetching, and error
 * handling out of the box.
 */

import { useQuery } from "@tanstack/react-query"

import { supabase } from "./client"
import type { Database, Tables } from "./db.types"
import { getSupabaseErrorMessage } from "./helpers"

// Type aliases from database
type CityRow = Tables<"cities">
type TourRow = Tables<"tours">
type POIRow = Tables<"pois_with_computed">

/**
 * Query key factories
 */
export const cityKeys = {
  all: ["cities"] as const,
  lists: () => [...cityKeys.all, "list"] as const,
  details: () => [...cityKeys.all, "detail"] as const,
  detail: (id: string) => [...cityKeys.details(), id] as const,
}

export const tourKeys = {
  all: ["tours"] as const,
  lists: () => [...tourKeys.all, "list"] as const,
  list: (filters?: string) => [...tourKeys.lists(), { filters }] as const,
  byCity: (cityId: string) => [...tourKeys.all, "byCity", cityId] as const,
  details: () => [...tourKeys.all, "detail"] as const,
  detail: (id: string) => [...tourKeys.details(), id] as const,
  search: (query: string) => [...tourKeys.all, "search", query] as const,
}

export const poiKeys = {
  all: ["pois"] as const,
  byTour: (tourId: string) => [...poiKeys.all, "byTour", tourId] as const,
}

/**
 * Fetch all cities from Supabase
 */
export async function fetchCities(): Promise<CityRow[]> {
  const { data, error } = await supabase.from("cities").select("*").order("canonical_name")

  if (error) {
    throw new Error(getSupabaseErrorMessage(error))
  }

  return data ?? []
}

/**
 * Fetch a single city by ID
 */
export async function fetchCityById(id: string): Promise<CityRow | null> {
  const { data, error } = await supabase.from("cities").select("*").eq("id", id).single()

  if (error) {
    throw new Error(getSupabaseErrorMessage(error))
  }

  return data
}

/**
 * Fetch all tours from Supabase
 */
export async function fetchTours(): Promise<TourRow[]> {
  const { data, error } = await supabase.from("tours").select("*").order("name")

  if (error) {
    throw new Error(getSupabaseErrorMessage(error))
  }

  return data ?? []
}

/**
 * Fetch a single tour by ID
 */
export async function fetchTourById(id: string): Promise<TourRow | null> {
  const { data, error } = await supabase.from("tours").select("*").eq("id", id).single()

  if (error) {
    throw new Error(getSupabaseErrorMessage(error))
  }

  return data
}

/**
 * Fetch tours for a specific city
 */
export async function fetchToursByCity(cityId: string): Promise<TourRow[]> {
  const { data, error } = await supabase
    .from("tours")
    .select("*")
    .eq("city_id", cityId)
    .order("name")

  if (error) {
    throw new Error(getSupabaseErrorMessage(error))
  }

  return data ?? []
}

/**
 * Search tours using the backend RPC function
 */
export async function searchTours(
  searchQuery: string,
): Promise<Database["public"]["Functions"]["search_tours"]["Returns"]> {
  const { data, error } = await supabase.rpc("search_tours", {
    search_query: searchQuery,
  })

  if (error) {
    throw new Error(getSupabaseErrorMessage(error))
  }

  return data ?? []
}

/**
 * Fetch POIs for a specific tour using the computed view
 */
export async function fetchPoisByTourId(tourId: string): Promise<POIRow[]> {
  const { data, error } = await supabase
    .from("pois_with_computed")
    .select("*")
    .eq("tour_id", tourId)
    .order("created_at")

  if (error) {
    throw new Error(getSupabaseErrorMessage(error))
  }

  return data ?? []
}

/**
 * Generate signed URL for audio file
 * @param audioPath - Storage path like "{tourId}/{poiId}/audio.mp3"
 * @param expiresIn - Expiry time in seconds (default: 1 hour)
 * @returns Signed URL or null if error
 */
export async function getAudioSignedUrl(
  audioPath: string | null,
  expiresIn: number = 3600,
): Promise<string | null> {
  if (!audioPath) {
    return null
  }

  console.log("audioPath", audioPath)

  try {
    const { data, error } = await supabase.storage
      .from("tour-audio")
      .createSignedUrl(audioPath, expiresIn)

    if (error) {
      console.error("Error generating signed URL:", error)
      return null
    }

    return data.signedUrl
  } catch (error) {
    console.error("Failed to generate signed URL:", error)
    return null
  }
}

/**
 * Hook to fetch all cities from Supabase
 *
 * @returns Query result with cities data, loading state, and error
 *
 * @example
 * ```tsx
 * const { data: cities, isLoading, error } = useCities()
 * ```
 */
export function useCities() {
  return useQuery({
    queryKey: cityKeys.lists(),
    queryFn: fetchCities,
  })
}

/**
 * Hook to fetch a single city by ID
 *
 * @param id - City ID
 * @returns Query result with city data, loading state, and error
 *
 * @example
 * ```tsx
 * const { data: city, isLoading, error } = useCityById("barcelona")
 * ```
 */
export function useCityById(id: string) {
  return useQuery({
    queryKey: cityKeys.detail(id),
    queryFn: () => fetchCityById(id),
    enabled: !!id,
  })
}

/**
 * Hook to fetch all tours from Supabase
 *
 * @returns Query result with tours data, loading state, and error
 *
 * @example
 * ```tsx
 * const { data: tours, isLoading, error } = useTours()
 * ```
 */
export function useTours() {
  return useQuery({
    queryKey: tourKeys.lists(),
    queryFn: fetchTours,
  })
}

/**
 * Hook to fetch a single tour by ID
 *
 * @param id - Tour ID
 * @returns Query result with tour data, loading state, and error
 *
 * @example
 * ```tsx
 * const { data: tour, isLoading, error } = useTourById("tour-123")
 * ```
 */
export function useTourById(id: string) {
  return useQuery({
    queryKey: tourKeys.detail(id),
    queryFn: () => fetchTourById(id),
    enabled: !!id,
  })
}

/**
 * Hook to fetch tours for a specific city
 *
 * @param cityId - City ID
 * @returns Query result with tours data, loading state, and error
 *
 * @example
 * ```tsx
 * const { data: tours, isLoading, error } = useToursByCity("barcelona")
 * ```
 */
export function useToursByCity(cityId: string) {
  return useQuery({
    queryKey: tourKeys.byCity(cityId),
    queryFn: () => fetchToursByCity(cityId),
    enabled: !!cityId,
  })
}

/**
 * Hook to fetch POIs for a specific tour
 *
 * @param tourId - Tour ID
 * @returns Query result with POIs data, loading state, and error
 *
 * @example
 * ```tsx
 * const { data: pois, isLoading, error } = usePoisByTourId("tour-123")
 * ```
 */
export function usePoisByTourId(tourId: string) {
  return useQuery({
    queryKey: poiKeys.byTour(tourId),
    queryFn: () => fetchPoisByTourId(tourId),
    enabled: !!tourId,
  })
}

/**
 * Hook to search tours using the backend RPC function
 *
 * @param query - Search query string
 * @returns Query result with search results, loading state, and error
 *
 * @example
 * ```tsx
 * const { data: searchResults, isLoading, error } = useSearchTours("barcelona")
 * ```
 */
export function useSearchTours(query: string) {
  return useQuery({
    queryKey: tourKeys.search(query),
    queryFn: () => searchTours(query),
    enabled: query.length > 0,
  })
}
