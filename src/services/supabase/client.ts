/**
 * Supabase client configuration
 *
 * This file creates a typed Supabase client instance that can be used
 * throughout the application. The client is configured with your Supabase
 * URL and anon key from the config files.
 *
 * Usage:
 *   import { supabase } from '@/services/supabase/client'
 *   const { data, error } = await supabase.from('table_name').select()
 */

import { createClient } from "@supabase/supabase-js"

import Config from "@/config"

import type { Database } from "./db.types"
import { supabaseStorage } from "./storage"

/**
 * Create a typed Supabase client instance
 *
 * The Database type is generated from your Supabase schema using:
 *   pnpm run gen:types
 *
 * This provides full TypeScript type safety for all database operations.
 *
 * The client is configured with:
 * - MMKV storage adapter for auth session persistence
 * - Auto token refresh enabled
 * - Session persistence enabled
 */
export const supabase = createClient<Database>(Config.supabaseUrl, Config.supabaseAnonKey, {
  auth: {
    storage: supabaseStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
})
