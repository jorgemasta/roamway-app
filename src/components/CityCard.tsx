import { Pressable, View, type ViewStyle, type ImageStyle, type TextStyle } from "react-native"
import { ImageBackground } from "react-native"
import { useRouter } from "expo-router"

import { City } from "@/models/types"
import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"

import { Text } from "./Text"

const CITY_CARD_WIDTH = 180
const CITY_CARD_HEIGHT = 240

interface CityCardProps {
  city: City
}

export function CityCard({ city }: CityCardProps) {
  const router = useRouter()
  const { themed } = useAppTheme()

  return (
    <Pressable
      onPress={() => router.push(`/(tabs)/(explore)/city/${city.id}`)}
      style={[
        themed($container),
        {
          width: CITY_CARD_WIDTH,
          height: CITY_CARD_HEIGHT,
        },
      ]}
    >
      {city.coverUrl ? (
        <ImageBackground
          source={{ uri: city.coverUrl }}
          style={$imageBackground}
          imageStyle={$imageStyle}
        >
          <View style={themed($labelContainer)}>
            <Text
              text={city.name.toUpperCase()}
              style={[$labelText, themed($labelTextColor)]}
              weight="bold"
              size="sm"
            />
          </View>
        </ImageBackground>
      ) : (
        <View style={themed($placeholder)}>
          <Text text={city.name} weight="bold" />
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

const $imageBackground: ViewStyle = {
  height: "100%",
  width: "100%",
}

const $imageStyle: ImageStyle = {
  borderRadius: 16,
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
