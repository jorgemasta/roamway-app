import { useState } from "react"
import { View, Pressable, Alert, Linking, type ViewStyle, type TextStyle } from "react-native"
import i18n from "i18next"
import { ChevronRight, Globe, Gauge, Volume2, Trash2 } from "lucide-react-native"

import { Screen } from "@/components/Screen"
import { Text } from "@/components/Text"
import { Switch } from "@/components/Toggle/Switch"
import { translate } from "@/i18n/translate"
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
      Alert.alert(translate("common:success"), translate("profileScreen:alerts.resetSuccess"))
    } else {
      setShowResetConfirm(true)
      setTimeout(() => setShowResetConfirm(false), 3000)
    }
  }

  const handleOpenLanguageSettings = async () => {
    try {
      await Linking.openSettings()
    } catch (error) {
      console.error("Failed to open settings:", error)
    }
  }

  const getLanguageDisplayName = (): string => {
    // Get the current active language from i18n
    const currentLanguage = i18n.language?.split("-")[0] || "en"
    const languageNames: Record<string, string> = {
      en: "English",
      es: "Español",
      fr: "Français",
      de: "Deutsch",
      it: "Italiano",
    }
    return languageNames[currentLanguage] || currentLanguage
  }

  return (
    <Screen preset="scroll">
      <View style={[themed($header), { padding: spacing.md, borderBottomColor: colors.separator }]}>
        <Text tx="profileScreen:title" weight="bold" size="xl" />
      </View>

      {/* Audio Settings */}
      <View style={[$section, { marginTop: spacing.md, paddingHorizontal: spacing.md }]}>
        <Text
          tx="profileScreen:audio"
          size="xs"
          weight="semiBold"
          style={[$sectionTitle, themed($textDimColor)]}
        />

        <Pressable style={themed($settingItem)} onPress={handleOpenLanguageSettings}>
          <View style={$settingLeft}>
            <Globe size={20} color={colors.primary} />
            <Text
              tx="profileScreen:language"
              size="md"
              style={[$settingLabel, { marginLeft: spacing.sm }]}
            />
          </View>
          <View style={$settingRight}>
            <Text
              text={getLanguageDisplayName()}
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
              tx="profileScreen:defaultSpeed"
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
          tx="profileScreen:playback"
          size="xs"
          weight="semiBold"
          style={[$sectionTitle, themed($textDimColor)]}
        />

        <View style={themed($settingItem)}>
          <View style={$settingLeft}>
            <Volume2 size={20} color={colors.primary} />
            <Text
              tx="profileScreen:autoAdvance"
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
          tx="profileScreen:data"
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
              tx={showResetConfirm ? "profileScreen:resetConfirm" : "profileScreen:resetProgress"}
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
        <Text
          tx="profileScreen:appVersion"
          size="sm"
          weight="semiBold"
          style={themed($textDimColor)}
        />
        <Text
          tx="profileScreen:appTagline"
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
