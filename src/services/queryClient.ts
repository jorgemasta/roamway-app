/**
 * TanStack Query client configuration
 *
 * This file creates and exports a QueryClient instance for use throughout
 * the application. The client is configured with default options for
 * React Native environments.
 */

import { QueryClient } from "@tanstack/react-query"

/**
 * Create a QueryClient instance with default options
 *
 * Default options:
 * - retry: 1 (retry failed requests once)
 * - staleTime: 5 minutes (data is considered fresh for 5 minutes)
 * - gcTime: 10 minutes (cached data is garbage collected after 10 minutes)
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 5 * 60 * 1000, // 5 minutes
      gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
    },
  },
})


