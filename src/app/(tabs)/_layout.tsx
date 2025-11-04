import { View, ViewStyle } from "react-native"
import { Tabs, useSegments } from "expo-router"
import { Compass, Heart, ShoppingBag, User } from "lucide-react-native"
import { useSafeAreaInsets } from "react-native-safe-area-context"

import MiniPlayer from "@/components/MiniPlayer"
import { translate } from "@/i18n/translate"
import { useAppTheme } from "@/theme/context"
import { useMiniPlayerOffset } from "@/utils/useMiniPlayerOffset"

export default function TabLayout() {
  const insets = useSafeAreaInsets()
  const segments = useSegments()
  const { theme } = useAppTheme()
  const { colors } = theme
  const miniPlayerOffset = useMiniPlayerOffset()

  // Check if we're in the explore stack (city or tour screens)
  const isInExploreStack = segments.some(
    (segment) => segment === "city" || segment === "tour" || segment === "(explore)",
  )

  return (
    <View style={$container}>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.textDim,
          headerShown: false,
          tabBarStyle: {
            paddingBottom: Math.max(insets.bottom, 8),
            paddingTop: 8,
            height: 60 + Math.max(insets.bottom, 8),
            backgroundColor: colors.background,
            borderTopColor: colors.separator,
          },
          sceneStyle: {
            paddingBottom: miniPlayerOffset,
          },
        }}
      >
        <Tabs.Screen
          name="(explore)"
          options={{
            title: translate("tabs:explore"),
            href: "/(tabs)/(explore)",
            tabBarIcon: ({ color, size, focused }) => (
              <Compass color={focused || isInExploreStack ? colors.primary : color} size={size} />
            ),
          }}
        />
        <Tabs.Screen
          name="favorites"
          options={{
            title: translate("tabs:favorites"),
            tabBarIcon: ({ color, size }) => <Heart color={color} size={size} />,
          }}
        />
        <Tabs.Screen
          name="purchased"
          options={{
            title: translate("tabs:purchased"),
            tabBarIcon: ({ color, size }) => <ShoppingBag color={color} size={size} />,
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: translate("tabs:profile"),
            tabBarIcon: ({ color, size }) => <User color={color} size={size} />,
          }}
        />
      </Tabs>
      <MiniPlayer />
    </View>
  )
}

const $container: ViewStyle = {
  flex: 1,
}
