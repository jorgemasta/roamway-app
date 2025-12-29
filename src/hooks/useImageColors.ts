import { useEffect, useState } from "react"
import { getColors, ImageColorsResult } from "react-native-image-colors"

export interface ImageColors {
  primary: string
  secondary: string
  background: string
  detail: string
  isLoading: boolean
  error: string | null
}

const DEFAULT_COLORS: ImageColors = {
  primary: "#1a1a2e",
  secondary: "#16213e",
  background: "#0f0f23",
  detail: "#e94560",
  isLoading: true,
  error: null,
}

/**
 * Extract dominant colors from an image URL
 * Returns colors similar to how Spotify/Apple Music creates dynamic backgrounds
 */
export function useImageColors(imageUrl: string | undefined | null): ImageColors {
  const [colors, setColors] = useState<ImageColors>(DEFAULT_COLORS)

  useEffect(() => {
    if (!imageUrl) {
      setColors({
        ...DEFAULT_COLORS,
        isLoading: false,
      })
      return
    }

    let isMounted = true

    const extractColors = async () => {
      try {
        setColors((prev) => ({ ...prev, isLoading: true, error: null }))

        const result: ImageColorsResult = await getColors(imageUrl, {
          fallback: "#1a1a2e",
          cache: true,
          key: imageUrl,
        })

        if (!isMounted) return

        if (result.platform === "android") {
          setColors({
            primary: result.dominant || DEFAULT_COLORS.primary,
            secondary: result.vibrant || result.muted || DEFAULT_COLORS.secondary,
            background: result.darkMuted || result.darkVibrant || DEFAULT_COLORS.background,
            detail: result.lightVibrant || result.lightMuted || DEFAULT_COLORS.detail,
            isLoading: false,
            error: null,
          })
        } else if (result.platform === "ios") {
          setColors({
            primary: result.primary || DEFAULT_COLORS.primary,
            secondary: result.secondary || DEFAULT_COLORS.secondary,
            background: result.background || DEFAULT_COLORS.background,
            detail: result.detail || DEFAULT_COLORS.detail,
            isLoading: false,
            error: null,
          })
        } else {
          // Web fallback
          setColors({
            ...DEFAULT_COLORS,
            isLoading: false,
          })
        }
      } catch (error) {
        if (!isMounted) return
        console.warn("Failed to extract image colors:", error)
        setColors({
          ...DEFAULT_COLORS,
          isLoading: false,
          error: error instanceof Error ? error.message : "Unknown error",
        })
      }
    }

    extractColors()

    return () => {
      isMounted = false
    }
  }, [imageUrl])

  return colors
}

/**
 * Helper to darken a hex color
 */
export function darkenColor(hex: string, percent: number): string {
  const num = parseInt(hex.replace("#", ""), 16)
  const amt = Math.round(2.55 * percent)
  const R = Math.max((num >> 16) - amt, 0)
  const G = Math.max(((num >> 8) & 0x00ff) - amt, 0)
  const B = Math.max((num & 0x0000ff) - amt, 0)
  return `#${(0x1000000 + R * 0x10000 + G * 0x100 + B).toString(16).slice(1)}`
}

/**
 * Helper to lighten a hex color
 */
export function lightenColor(hex: string, percent: number): string {
  const num = parseInt(hex.replace("#", ""), 16)
  const amt = Math.round(2.55 * percent)
  const R = Math.min((num >> 16) + amt, 255)
  const G = Math.min(((num >> 8) & 0x00ff) + amt, 255)
  const B = Math.min((num & 0x0000ff) + amt, 255)
  return `#${(0x1000000 + R * 0x10000 + G * 0x100 + B).toString(16).slice(1)}`
}

/**
 * Helper to add opacity to a hex color
 */
export function addOpacity(hex: string, opacity: number): string {
  const alpha = Math.round(opacity * 255)
    .toString(16)
    .padStart(2, "0")
  return `${hex}${alpha}`
}
