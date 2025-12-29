/**
 * Supabase query hooks and functions
 *
 * This file contains TanStack Query hooks and query functions for fetching
 * data from Supabase. These hooks provide caching, refetching, and error
 * handling out of the box.
 */

import { useQuery } from "@tanstack/react-query"
import i18n from "i18next"

import { supabase } from "./client"
import type { Database, Tables } from "./db.types"
import { getSupabaseErrorMessage } from "./helpers"

// Type aliases from database
type CityRow = Tables<"cities">
type TourRow = Tables<"tours">
type TourTranslationRow = Tables<"tour_translations">
type POIRow = Tables<"pois">
type POITranslationRow = Tables<"poi_translations">

// Extended types with translations
export type TourWithTranslation = TourRow & {
  name: string
  summary: string
  language: string
}

export type POIWithTranslation = POIRow & {
  title: string
  subtitle: string | null
  summary: string
  audio_path: string | null
  viewing_hint: string | null
}

/**
 * Get current language code from i18n
 */
function getCurrentLanguage(): string {
  return i18n.language?.split("-")[0] || "en"
}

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
  list: (filters?: string, language?: string) =>
    [...tourKeys.lists(), { filters, language }] as const,
  byCity: (cityId: string, language?: string) =>
    [...tourKeys.all, "byCity", cityId, language] as const,
  details: () => [...tourKeys.all, "detail"] as const,
  detail: (id: string, language?: string) => [...tourKeys.details(), id, language] as const,
  search: (query: string) => [...tourKeys.all, "search", query] as const,
}

export const poiKeys = {
  all: ["pois"] as const,
  byTour: (tourId: string, language?: string) =>
    [...poiKeys.all, "byTour", tourId, language] as const,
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
 * Fetch all tours from Supabase with translations
 */
export async function fetchTours(language?: string): Promise<TourWithTranslation[]> {
  const lang = language || getCurrentLanguage()

  const { data, error } = await supabase
    .from("tours")
    .select(
      `
      *,
      tour_translations!inner(
        language,
        name,
        summary
      )
    `,
    )
    .eq("tour_translations.language", lang)
    .order("name", { foreignTable: "tour_translations", ascending: true })

  if (error) {
    throw new Error(getSupabaseErrorMessage(error))
  }

  // Transform the data to flatten the translation fields
  return (
    data?.map((tour) => {
      const translation = Array.isArray(tour.tour_translations)
        ? tour.tour_translations[0]
        : tour.tour_translations
      return {
        ...tour,
        name: translation?.name || "",
        summary: translation?.summary || "",
        language: lang,
      }
    }) ?? []
  )
}

/**
 * Fetch a single tour by ID with translations
 */
export async function fetchTourById(
  id: string,
  language?: string,
): Promise<TourWithTranslation | null> {
  const lang = language || getCurrentLanguage()

  const { data, error } = await supabase
    .from("tours")
    .select(
      `
      *,
      tour_translations!inner(
        language,
        name,
        summary
      )
    `,
    )
    .eq("id", id)
    .eq("tour_translations.language", lang)
    .single()

  if (error) {
    throw new Error(getSupabaseErrorMessage(error))
  }

  if (!data) {
    return null
  }

  // Transform the data to flatten the translation fields
  const translation = Array.isArray(data.tour_translations)
    ? data.tour_translations[0]
    : data.tour_translations
  return {
    ...data,
    name: translation?.name || "",
    summary: translation?.summary || "",
    language: lang,
  }
}

/**
 * Fetch tours for a specific city with translations
 */
export async function fetchToursByCity(
  cityId: string,
  language?: string,
): Promise<TourWithTranslation[]> {
  const lang = language || getCurrentLanguage()

  const { data, error } = await supabase
    .from("tours")
    .select(
      `
      *,
      tour_translations!inner(
        language,
        name,
        summary
      )
    `,
    )
    .eq("city_id", cityId)
    .eq("tour_translations.language", lang)
    .order("name", { foreignTable: "tour_translations", ascending: true })

  if (error) {
    throw new Error(getSupabaseErrorMessage(error))
  }

  // Transform the data to flatten the translation fields
  return (
    data?.map((tour) => {
      const translation = Array.isArray(tour.tour_translations)
        ? tour.tour_translations[0]
        : tour.tour_translations
      return {
        ...tour,
        name: translation?.name || "",
        summary: translation?.summary || "",
        language: lang,
      }
    }) ?? []
  )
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
 * Fetch POIs for a specific tour with translations
 */
export async function fetchPoisByTourId(
  tourId: string,
  language?: string,
): Promise<POIWithTranslation[]> {
  const lang = language || getCurrentLanguage()

  const { data, error } = await supabase
    .from("pois")
    .select(
      `
      *,
      poi_translations!inner(
        language,
        title,
        subtitle,
        summary,
        audio_path,
        viewing_hint
      )
    `,
    )
    .eq("tour_id", tourId)
    .eq("poi_translations.language", lang)
    .order("order_index")

  if (error) {
    throw new Error(getSupabaseErrorMessage(error))
  }

  // Transform the data to flatten the translation fields
  return (
    data?.map((poi) => {
      const translation = Array.isArray(poi.poi_translations)
        ? poi.poi_translations[0]
        : poi.poi_translations
      return {
        ...poi,
        title: translation?.title || "",
        subtitle: translation?.subtitle || null,
        summary: translation?.summary || "",
        audio_path: translation?.audio_path || null,
        viewing_hint: translation?.viewing_hint || null,
      }
    }) ?? []
  )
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
 * @param language - Optional language code (defaults to current i18n language)
 * @returns Query result with tours data, loading state, and error
 *
 * @example
 * ```tsx
 * const { data: tours, isLoading, error } = useTours()
 * ```
 */
export function useTours(language?: string) {
  const lang = language || getCurrentLanguage()
  return useQuery({
    queryKey: [...tourKeys.lists(), lang],
    queryFn: () => fetchTours(lang),
  })
}

/**
 * Hook to fetch a single tour by ID
 *
 * @param id - Tour ID
 * @param language - Optional language code (defaults to current i18n language)
 * @returns Query result with tour data, loading state, and error
 *
 * @example
 * ```tsx
 * const { data: tour, isLoading, error } = useTourById("tour-123")
 * ```
 */
export function useTourById(id: string, language?: string) {
  const lang = language || getCurrentLanguage()
  return useQuery({
    queryKey: tourKeys.detail(id, lang),
    queryFn: () => fetchTourById(id, lang),
    enabled: !!id,
  })
}

/**
 * Hook to fetch tours for a specific city
 *
 * @param cityId - City ID
 * @param language - Optional language code (defaults to current i18n language)
 * @returns Query result with tours data, loading state, and error
 *
 * @example
 * ```tsx
 * const { data: tours, isLoading, error } = useToursByCity("barcelona")
 * ```
 */
export function useToursByCity(cityId: string, language?: string) {
  const lang = language || getCurrentLanguage()
  return useQuery({
    queryKey: tourKeys.byCity(cityId, lang),
    queryFn: () => fetchToursByCity(cityId, lang),
    enabled: !!cityId,
  })
}

/**
 * Hook to fetch POIs for a specific tour
 *
 * @param tourId - Tour ID
 * @param language - Optional language code (defaults to current i18n language)
 * @returns Query result with POIs data, loading state, and error
 *
 * @example
 * ```tsx
 * const { data: pois, isLoading, error } = usePoisByTourId("tour-123")
 * ```
 */
export function usePoisByTourId(tourId: string, language?: string) {
  const lang = language || getCurrentLanguage()
  return useQuery({
    queryKey: poiKeys.byTour(tourId, lang),
    queryFn: () => fetchPoisByTourId(tourId, lang),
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
