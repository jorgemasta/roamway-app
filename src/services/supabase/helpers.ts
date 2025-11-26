/**
 * Supabase helper functions and utilities
 *
 * Common patterns and utilities for working with Supabase in the app.
 */

/**
 * Helper to handle Supabase query errors
 *
 * @param error The error from Supabase
 * @returns A user-friendly error message
 */
export function getSupabaseErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message
  }
  if (typeof error === "object" && error !== null && "message" in error) {
    return String(error.message)
  }
  return "An unknown error occurred"
}
