/**
 * These are configuration settings for the dev environment.
 *
 * Do not include API secrets in this file or anywhere in your JS.
 *
 * https://reactnative.dev/docs/security#storing-sensitive-info
 *
 * For local Supabase development, use:
 * - supabaseUrl: "http://localhost:54321" (or your local Supabase URL)
 * - supabaseAnonKey: Get from your local Supabase project settings
 */
export default {
  API_URL: "https://api.rss2json.com/v1/",
  supabaseUrl: process.env.EXPO_PUBLIC_SUPABASE_URL || "http://localhost:54321",
  supabaseAnonKey:
    process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY ||
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZS1kZW1vIiwicm9sZSI6ImFub24iLCJleHAiOjE5ODM4MTI5OTZ9.CRXP1A7WOeoJeXxjNni43kdQwgnWNReilDMblYTn_I0",
}
