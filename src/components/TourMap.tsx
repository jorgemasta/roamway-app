import { useMemo } from "react"
import { Platform, View, type ViewStyle } from "react-native"
import { AppleMaps, GoogleMaps } from "expo-maps"

import type { POIWithTranslation } from "@/services/supabase/queries"
import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"

interface TourMapProps {
  pois: POIWithTranslation[]
  onMarkerPress?: (poi: POIWithTranslation, index: number) => void
}

/**
 * Map component that displays POI markers for a tour.
 * Uses Apple Maps on iOS and Google Maps on Android.
 */
export function TourMap({ pois, onMarkerPress }: TourMapProps) {
  const { theme, themed, themeContext } = useAppTheme()
  const isDark = themeContext === "dark"

  // Filter POIs with valid coordinates (exclude 0,0 which are likely unset defaults)
  const validPois = useMemo(() => {
    return pois.filter(
      (poi) =>
        typeof poi.latitude === "number" &&
        typeof poi.longitude === "number" &&
        !isNaN(poi.latitude) &&
        !isNaN(poi.longitude) &&
        !(poi.latitude === 0 && poi.longitude === 0),
    )
  }, [pois])

  // Calculate camera region to fit all markers
  const cameraPosition = useMemo(() => {
    if (validPois.length === 0) {
      return {
        coordinates: { latitude: 0, longitude: 0 },
        zoom: 12,
      }
    }

    if (validPois.length === 1) {
      return {
        coordinates: {
          latitude: validPois[0].latitude,
          longitude: validPois[0].longitude,
        },
        zoom: 15,
      }
    }

    // Calculate bounds
    const lats = validPois.map((p) => p.latitude)
    const lngs = validPois.map((p) => p.longitude)
    const minLat = Math.min(...lats)
    const maxLat = Math.max(...lats)
    const minLng = Math.min(...lngs)
    const maxLng = Math.max(...lngs)

    // Calculate center
    const centerLat = (minLat + maxLat) / 2
    const centerLng = (minLng + maxLng) / 2

    // Calculate appropriate zoom level based on span
    const latSpan = maxLat - minLat
    const lngSpan = maxLng - minLng
    const maxSpan = Math.max(latSpan, lngSpan)

    // Rough zoom calculation (higher zoom = more zoomed in)
    let zoom = 14
    if (maxSpan > 0.1) zoom = 12
    if (maxSpan > 0.5) zoom = 10
    if (maxSpan > 1) zoom = 8
    if (maxSpan > 2) zoom = 6

    return {
      coordinates: { latitude: centerLat, longitude: centerLng },
      zoom,
    }
  }, [validPois])

  // Create Apple Maps annotations with numbered markers
  const appleAnnotations = useMemo(() => {
    return validPois.map((poi, index) => ({
      id: poi.id || `poi-${index}`,
      coordinates: {
        latitude: poi.latitude,
        longitude: poi.longitude,
      },
      title: poi.title || `Stop ${index + 1}`,
      text: String(index + 1),
      backgroundColor: theme.colors.primary,
      textColor: theme.colors.palette.neutral100,
    }))
  }, [validPois, theme.colors.primary, theme.colors.palette.neutral100])

  // Create Google Maps markers
  const googleMarkers = useMemo(() => {
    return validPois.map((poi, index) => ({
      id: poi.id || `poi-${index}`,
      coordinates: {
        latitude: poi.latitude,
        longitude: poi.longitude,
      },
      title: poi.title || `Stop ${index + 1}`,
      snippet: `Stop ${index + 1}`,
    }))
  }, [validPois])

  // Create a map from POI id to POI for marker press handling
  const poiMap = useMemo(() => {
    const map = new Map<string, { poi: POIWithTranslation; index: number }>()
    validPois.forEach((poi, index) => {
      const id = poi.id || `poi-${index}`
      map.set(id, { poi, index })
    })
    return map
  }, [validPois])

  // Create a stable key based on POI IDs to force re-mount when POIs change
  const mapKey = useMemo(() => {
    return validPois.map((p) => p.id).join("-")
  }, [validPois])

  if (validPois.length === 0) {
    return null
  }

  const handleMarkerClick = (markerId: string | undefined) => {
    if (!markerId || !onMarkerPress) return
    const poiData = poiMap.get(markerId)
    if (poiData) {
      onMarkerPress(poiData.poi, poiData.index)
    }
  }

  if (Platform.OS === "ios") {
    return (
      <View style={themed($container)}>
        <AppleMaps.View
          key={mapKey}
          style={$map}
          cameraPosition={cameraPosition}
          annotations={appleAnnotations}
          uiSettings={{
            compassEnabled: false,
            scaleBarEnabled: false,
            togglePitchEnabled: false,
            myLocationButtonEnabled: false,
          }}
          onMarkerClick={(event) => handleMarkerClick(event.id)}
        />
      </View>
    )
  }

  if (Platform.OS === "android") {
    return (
      <View style={themed($container)}>
        <GoogleMaps.View
          key={mapKey}
          style={$map}
          cameraPosition={cameraPosition}
          markers={googleMarkers}
          uiSettings={{
            compassEnabled: false,
            myLocationButtonEnabled: false,
            zoomControlsEnabled: false,
            mapToolbarEnabled: false,
          }}
          colorScheme={isDark ? GoogleMaps.MapColorScheme.DARK : GoogleMaps.MapColorScheme.LIGHT}
          onMarkerClick={(event) => handleMarkerClick(event.id)}
        />
      </View>
    )
  }

  // Web or other platforms - show nothing
  return null
}

const $container: ThemedStyle<ViewStyle> = (theme) => ({
  height: 200,
  borderRadius: 12,
  overflow: "hidden",
  marginVertical: theme.spacing.md,
  backgroundColor: theme.colors.palette.neutral300,
})

const $map: ViewStyle = {
  flex: 1,
}
