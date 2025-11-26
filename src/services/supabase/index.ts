/**
 * Supabase service exports
 *
 * This file exports the Supabase client, query hooks, and type helpers for use throughout
 * the application.
 */

export { supabase } from "./client"
export { getSupabaseErrorMessage } from "./helpers"
export { useTours, fetchTours, tourKeys } from "./queries"
export type * from "./db.types"
