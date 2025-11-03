import { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, Switch } from 'react-native';
import { useUserProgressStore } from '@/store/user-progress-store';
import { ChevronRight, Globe, Gauge, Volume2, Trash2 } from 'lucide-react-native';

/**
 * Profile/Settings Screen
 */
export default function ProfileScreen() {
  const { settings, updateSettings, resetProgress } = useUserProgressStore()
  const [showResetConfirm, setShowResetConfirm] = useState(false)

  const handleResetProgress = async () => {
    if (showResetConfirm) {
      await resetProgress()
      setShowResetConfirm(false)
      alert("Progress reset successfully")
    } else {
      setShowResetConfirm(true)
      setTimeout(() => setShowResetConfirm(false), 3000)
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Settings</Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Language */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Audio</Text>

          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <Globe size={20} color="#FF5533" />
              <Text style={styles.settingLabel}>Language</Text>
            </View>
            <View style={styles.settingRight}>
              <Text style={styles.settingValue}>
                {settings.language === "en" ? "English" : "Español"}
              </Text>
              <ChevronRight size={20} color="#9CA3AF" />
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <Gauge size={20} color="#FF5533" />
              <Text style={styles.settingLabel}>Default Speed</Text>
            </View>
            <View style={styles.settingRight}>
              <Text style={styles.settingValue}>{settings.defaultPlaybackSpeed}x</Text>
              <ChevronRight size={20} color="#9CA3AF" />
            </View>
          </TouchableOpacity>
        </View>

        {/* Playback */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Playback</Text>

          <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <Volume2 size={20} color="#FF5533" />
              <Text style={styles.settingLabel}>Auto-advance to next</Text>
            </View>
            <Switch
              value={settings.autoAdvanceToNext}
              onValueChange={(value) => updateSettings({ autoAdvanceToNext: value })}
              trackColor={{ false: "#E5E7EB", true: "#FFD4CE" }}
              thumbColor={settings.autoAdvanceToNext ? "#FF5533" : "#F3F4F6"}
            />
          </View>
        </View>

        {/* Data */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Data</Text>

          <TouchableOpacity
            style={[styles.settingItem, showResetConfirm && styles.dangerItem]}
            onPress={handleResetProgress}
          >
            <View style={styles.settingLeft}>
              <Trash2 size={20} color={showResetConfirm ? "#EF4444" : "#FF5533"} />
              <Text style={[styles.settingLabel, showResetConfirm && styles.dangerText]}>
                {showResetConfirm ? "Tap again to confirm" : "Reset all progress"}
              </Text>
            </View>
            <ChevronRight size={20} color="#9CA3AF" />
          </TouchableOpacity>
        </View>

        {/* App Info */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>Roamway MVP v0.1.0</Text>
          <Text style={styles.footerSubtext}>Audio-first city tours</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#F9FAFB',
    flex: 1,
  },
  content: {
    flex: 1,
  },
  dangerItem: {
    backgroundColor: '#FEF2F2',
  },
  dangerText: {
    color: '#EF4444',
    fontWeight: '600',
  },
  footer: {
    alignItems: 'center',
    padding: 40,
  },
  footerSubtext: {
    fontSize: 12,
    color: '#D1D5DB',
    marginTop: 4,
  },
  footerText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#9CA3AF',
  },
  header: {
    padding: 20,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  section: {
    marginTop: 24,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 12,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 8,
  },
  settingLabel: {
    fontSize: 16,
    color: '#111827',
    marginLeft: 12,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingValue: {
    fontSize: 16,
    color: '#6B7280',
    marginRight: 8,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#111827',
  },
})
