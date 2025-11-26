/**
 * Supabase storage adapter for React Native using MMKV
 *
 * This adapter allows Supabase to persist authentication sessions
 * using the app's existing MMKV storage solution.
 */

import type { SupportedStorage } from "@supabase/supabase-js"

import { loadString, saveString, remove } from "@/utils/storage"

/**
 * Storage key for Supabase auth session
 */
const SUPABASE_AUTH_KEY = "supabase.auth.token"

/**
 * MMKV storage adapter for Supabase
 *
 * This implements the Storage interface required by Supabase's auth system
 * to persist authentication sessions in React Native.
 */
export const supabaseStorage: SupportedStorage = {
  getItem: (key: string): string | null => {
    try {
      const value = loadString(`${SUPABASE_AUTH_KEY}.${key}`)
      return value ?? null
    } catch {
      return null
    }
  },

  setItem: (key: string, value: string): void => {
    try {
      saveString(`${SUPABASE_AUTH_KEY}.${key}`, value)
    } catch {
      // Silently fail if storage is unavailable
    }
  },

  removeItem: (key: string): void => {
    try {
      remove(`${SUPABASE_AUTH_KEY}.${key}`)
    } catch {
      // Silently fail if storage is unavailable
    }
  },
}
