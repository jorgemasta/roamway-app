/**
 * Supabase query hooks and functions
 *
 * This file contains TanStack Query hooks and query functions for fetching
 * data from Supabase. These hooks provide caching, refetching, and error
 * handling out of the box.
 */

import { useQuery } from "@tanstack/react-query"

import { supabase } from "./client"
import type { Database } from "./db.types"
import { getSupabaseErrorMessage } from "./helpers"

type TourRow = Database["public"]["Tables"]["tours"]["Row"]

/**
 * Query function to fetch all tours from Supabase
 */
export async function fetchTours(): Promise<TourRow[]> {
  const { data, error } = await supabase.from("tours").select("*")

  if (error) {
    throw new Error(getSupabaseErrorMessage(error))
  }

  return data ?? []
}

/**
 * Query key factory for tours queries
 */
export const tourKeys = {
  all: ["tours"] as const,
  lists: () => [...tourKeys.all, "list"] as const,
  list: (filters?: string) => [...tourKeys.lists(), { filters }] as const,
  details: () => [...tourKeys.all, "detail"] as const,
  detail: (id: string) => [...tourKeys.details(), id] as const,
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
