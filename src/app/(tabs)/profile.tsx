import { useState } from "react"
import { View, Pressable, Alert, type ViewStyle, type TextStyle } from "react-native"
import { ChevronRight, Globe, Gauge, Volume2, Trash2 } from "lucide-react-native"

import { Screen } from "@/components/Screen"
import { Text } from "@/components/Text"
import { Switch } from "@/components/Toggle/Switch"
import { useUserProgressStore } from "@/stores/useUserProgressStore"
import { useAppTheme } from "@/theme/context"
import type { ThemedStyle } from "@/theme/types"

/**
 * Profile/Settings Screen
 */
export default function ProfileScreen() {
  const { theme, themed } = useAppTheme()
  const { colors, spacing } = theme
  const { settings, updateSettings, resetProgress } = useUserProgressStore()
  const [showResetConfirm, setShowResetConfirm] = useState(false)

  const handleResetProgress = async () => {
    if (showResetConfirm) {
      await resetProgress()
      setShowResetConfirm(false)
      Alert.alert("Success", "Progress reset successfully")
    } else {
      setShowResetConfirm(true)
      setTimeout(() => setShowResetConfirm(false), 3000)
    }
  }

  return (
    <Screen preset="scroll">
      <View style={[themed($header), { padding: spacing.md, borderBottomColor: colors.separator }]}>
        <Text text="Settings" weight="bold" size="xl" />
      </View>

      {/* Audio Settings */}
      <View style={[$section, { marginTop: spacing.md, paddingHorizontal: spacing.md }]}>
        <Text
          text="Audio"
          size="xs"
          weight="semiBold"
          style={[$sectionTitle, themed($textDimColor)]}
        />

        <Pressable style={themed($settingItem)}>
          <View style={$settingLeft}>
            <Globe size={20} color={colors.primary} />
            <Text text="Language" size="md" style={[$settingLabel, { marginLeft: spacing.sm }]} />
          </View>
          <View style={$settingRight}>
            <Text
              text={settings.language === "en" ? "English" : "Español"}
              size="md"
              style={[$settingValue, themed($textDimColor), { marginRight: spacing.xs }]}
            />
            <ChevronRight size={20} color={colors.textDim} />
          </View>
        </Pressable>

        <Pressable style={themed($settingItem)}>
          <View style={$settingLeft}>
            <Gauge size={20} color={colors.primary} />
            <Text
              text="Default Speed"
              size="md"
              style={[$settingLabel, { marginLeft: spacing.sm }]}
            />
          </View>
          <View style={$settingRight}>
            <Text
              text={`${settings.defaultPlaybackSpeed}x`}
              size="md"
              style={[$settingValue, themed($textDimColor), { marginRight: spacing.xs }]}
            />
            <ChevronRight size={20} color={colors.textDim} />
          </View>
        </Pressable>
      </View>

      {/* Playback Settings */}
      <View style={[$section, { marginTop: spacing.lg, paddingHorizontal: spacing.lg }]}>
        <Text
          text="Playback"
          size="xs"
          weight="semiBold"
          style={[$sectionTitle, themed($textDimColor)]}
        />

        <View style={themed($settingItem)}>
          <View style={$settingLeft}>
            <Volume2 size={20} color={colors.primary} />
            <Text
              text="Auto-advance to next"
              size="md"
              style={[$settingLabel, { marginLeft: spacing.sm }]}
            />
          </View>
          <Switch
            value={settings.autoAdvanceToNext}
            onValueChange={(value) => updateSettings({ autoAdvanceToNext: value })}
          />
        </View>
      </View>

      {/* Data Settings */}
      <View style={[$section, { marginTop: spacing.lg, paddingHorizontal: spacing.lg }]}>
        <Text
          text="Data"
          size="xs"
          weight="semiBold"
          style={[$sectionTitle, themed($textDimColor)]}
        />

        <Pressable
          style={[
            themed($settingItem),
            {
              backgroundColor: showResetConfirm
                ? colors.errorBackground
                : colors.palette.neutral100,
            },
          ]}
          onPress={handleResetProgress}
        >
          <View style={$settingLeft}>
            <Trash2 size={20} color={showResetConfirm ? colors.error : colors.primary} />
            <Text
              text={showResetConfirm ? "Tap again to confirm" : "Reset all progress"}
              size="md"
              weight={showResetConfirm ? "semiBold" : "normal"}
              style={[
                $settingLabel,
                {
                  marginLeft: spacing.sm,
                  color: showResetConfirm ? colors.error : colors.text,
                },
              ]}
            />
          </View>
          <ChevronRight size={20} color={colors.textDim} />
        </Pressable>
      </View>

      {/* App Info */}
      <View style={[$footer, { padding: spacing.xl }]}>
        <Text text="Roamway MVP v0.1.0" size="sm" weight="semiBold" style={themed($textDimColor)} />
        <Text
          text="Audio-first city tours"
          size="xs"
          style={[themed($textDimColor), { marginTop: spacing.xxs }]}
        />
      </View>
    </Screen>
  )
}

const $header: ThemedStyle<ViewStyle> = () => ({
  borderBottomWidth: 1,
})

const $section: ViewStyle = {
  marginBottom: 24,
}

const $sectionTitle: TextStyle = {
  letterSpacing: 0.5,
  marginBottom: 12,
  textTransform: "uppercase",
}

const $settingItem: ThemedStyle<ViewStyle> = (theme) => ({
  alignItems: "center",
  borderRadius: 12,
  flexDirection: "row",
  justifyContent: "space-between",
  marginBottom: 8,
  padding: 16,
  backgroundColor: theme.colors.palette.neutral100,
})

const $settingLabel: TextStyle = {}

const $settingLeft: ViewStyle = {
  alignItems: "center",
  flex: 1,
  flexDirection: "row",
}

const $settingRight: ViewStyle = {
  alignItems: "center",
  flexDirection: "row",
}

const $settingValue: TextStyle = {}

const $footer: ViewStyle = {
  alignItems: "center",
}

const $textDimColor: ThemedStyle<TextStyle> = (theme) => ({
  color: theme.colors.textDim,
})
