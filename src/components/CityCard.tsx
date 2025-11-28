import { Pressable, View, type ViewStyle, type ImageStyle, type TextStyle } from "react-native"
import { useRouter } from "expo-router"

import { AutoImage } from "@/components/AutoImage"
import type { Tables } from "@/services/supabase/db.types"
import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"

import { Text } from "./Text"

const CITY_CARD_WIDTH = 180
const CITY_CARD_HEIGHT = 240

interface CityCardProps {
  city: Tables<"cities">
}

export function CityCard({ city }: CityCardProps) {
  const router = useRouter()
  const { themed } = useAppTheme()

  return (
    <Pressable
      onPress={() => router.push(`/(tabs)/explore/city/${city.id}`)}
      style={[
        themed($container),
        {
          width: CITY_CARD_WIDTH,
          height: CITY_CARD_HEIGHT,
        },
      ]}
    >
      {city.image_url ? (
        <View style={themed($imageContainer)}>
          <AutoImage
            source={{ uri: city.image_url }}
            style={$image}
            maxWidth={CITY_CARD_WIDTH}
            maxHeight={CITY_CARD_HEIGHT}
            resizeMode="cover"
          />
          <View style={themed($labelContainer)}>
            <Text
              text={city.canonical_name.toUpperCase()}
              style={[$labelText, themed($labelTextColor)]}
              weight="bold"
              size="sm"
            />
          </View>
        </View>
      ) : (
        <View style={themed($placeholder)}>
          <Text text={city.canonical_name} weight="bold" />
        </View>
      )}
    </Pressable>
  )
}

const $container: ThemedStyle<ViewStyle> = (theme) => ({
  borderRadius: 16,
  elevation: 4,
  marginRight: 8,
  overflow: "hidden",
  shadowColor: theme.colors.palette.neutral800,
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.1,
  shadowRadius: 8,
})

const $imageContainer: ThemedStyle<ViewStyle> = (theme) => ({
  height: "100%",
  width: "100%",
  position: "relative",
  backgroundColor: theme.colors.palette.neutral100,
})

const $image: ImageStyle = {
  borderRadius: 16,
  height: "100%",
  width: "100%",
}

const $labelContainer: ThemedStyle<ViewStyle> = (theme) => ({
  borderBottomLeftRadius: 0,
  borderRadius: 4,
  left: 12,
  paddingHorizontal: 8,
  paddingVertical: 6,
  position: "absolute",
  top: 12,
  backgroundColor: theme.colors.palette.secondary800,
})

const $labelText: TextStyle = {
  letterSpacing: 0.5,
}

const $labelTextColor: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.palette.neutral100,
})

const $placeholder: ThemedStyle<ViewStyle> = (theme) => ({
  alignItems: "center",
  flex: 1,
  justifyContent: "center",
  backgroundColor: theme.colors.palette.neutral200,
})
