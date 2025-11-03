import { Linking, Platform } from 'react-native';
import * as ExpoLinking from 'expo-linking';

/**
 * Map Linking Utilities
 * Opens Apple Maps or Google Maps with directions to a POI
 */

export interface LocationCoordinates {
  latitude: number;
  longitude: number;
  label?: string;
  address?: string;
}

/**
 * Open Apple Maps or Google Maps with directions to a location
 */
export async function openDirections(location: LocationCoordinates): Promise<boolean> {
  const { latitude, longitude, label, address } = location;

  try {
    if (Platform.OS === 'ios') {
      // Use Apple Maps on iOS
      const appleMapsUrl = `http://maps.apple.com/?daddr=${latitude},${longitude}${
        label ? `&q=${encodeURIComponent(label)}` : ''
      }`;

      const canOpen = await Linking.canOpenURL(appleMapsUrl);
      if (canOpen) {
        await Linking.openURL(appleMapsUrl);
        return true;
      }
    }

    // Use Google Maps on Android or as fallback
    const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}${
      label ? `&destination_place_id=${encodeURIComponent(label)}` : ''
    }`;

    const canOpen = await Linking.canOpenURL(googleMapsUrl);
    if (canOpen) {
      await Linking.openURL(googleMapsUrl);
      return true;
    }

    // Final fallback: web browser
    const webUrl = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;
    await Linking.openURL(webUrl);
    return true;
  } catch (error) {
    console.error('Failed to open maps:', error);
    return false;
  }
}

/**
 * Open location in maps (view only, no directions)
 */
export async function openLocation(location: LocationCoordinates): Promise<boolean> {
  const { latitude, longitude, label } = location;

  try {
    if (Platform.OS === 'ios') {
      // Apple Maps
      const url = `http://maps.apple.com/?ll=${latitude},${longitude}${
        label ? `&q=${encodeURIComponent(label)}` : ''
      }`;

      const canOpen = await Linking.canOpenURL(url);
      if (canOpen) {
        await Linking.openURL(url);
        return true;
      }
    }

    // Google Maps
    const url = `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`;
    await Linking.openURL(url);
    return true;
  } catch (error) {
    console.error('Failed to open location:', error);
    return false;
  }
}

/**
 * Check if maps app is available
 */
export async function canOpenMaps(): Promise<boolean> {
  try {
    if (Platform.OS === 'ios') {
      return await Linking.canOpenURL('http://maps.apple.com/');
    }
    return await Linking.canOpenURL('https://www.google.com/maps/');
  } catch {
    return false;
  }
}
