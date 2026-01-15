import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Pressable,
  Switch,
  Alert,
} from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'expo-image';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Avatar } from '@/components/ui/Avatar';
import { Card } from '@/components/ui/Card';
import { useTheme } from '@/hooks/useTheme';
import { useAuthStore } from '@/store/useAuthStore';
import { Colors } from '@/constants/Colors';

export default function ProfileScreen() {
  const { colors, isDark } = useTheme();
  const insets = useSafeAreaInsets();
  const { user, logout, updateProfile } = useAuthStore();
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [darkModeEnabled, setDarkModeEnabled] = useState(isDark);

  const handleLogout = () => {
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Sign Out',
        style: 'destructive',
        onPress: () => {
          logout();
          router.replace('/');
        },
      },
    ]);
  };

  const settingsSections = [
    {
      title: 'Account',
      items: [
        {
          icon: 'key-outline',
          label: 'Privacy',
          value: 'Everyone',
          onPress: () => {},
        },
        {
          icon: 'shield-checkmark-outline',
          label: 'Security',
          onPress: () => {},
        },
        {
          icon: 'cloud-outline',
          label: 'Data & Storage',
          value: '1.2 GB',
          onPress: () => {},
        },
      ],
    },
    {
      title: 'Preferences',
      items: [
        {
          icon: 'notifications-outline',
          label: 'Notifications',
          isToggle: true,
          value: notificationsEnabled,
          onToggle: setNotificationsEnabled,
        },
        {
          icon: 'moon-outline',
          label: 'Dark Mode',
          isToggle: true,
          value: darkModeEnabled,
          onToggle: setDarkModeEnabled,
        },
        {
          icon: 'language-outline',
          label: 'Language',
          value: 'English',
          onPress: () => {},
        },
      ],
    },
    {
      title: 'Support',
      items: [
        {
          icon: 'help-circle-outline',
          label: 'Help Center',
          onPress: () => {},
        },
        {
          icon: 'document-text-outline',
          label: 'Terms & Privacy',
          onPress: () => {},
        },
        {
          icon: 'information-circle-outline',
          label: 'About',
          value: 'v1.0.0',
          onPress: () => {},
        },
      ],
    },
  ];

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={{ paddingBottom: insets.bottom + 100 }}
      showsVerticalScrollIndicator={false}
    >
      {/* Header with Profile */}
      <LinearGradient
        colors={Colors.gradients.nature as [string, string, ...string[]]}
        style={[styles.header, { paddingTop: insets.top + 20 }]}
      >
        <View style={styles.profileSection}>
          <View style={styles.avatarContainer}>
            <Avatar
              source={user?.avatar}
              name={user?.name}
              size="xl"
            />
            <Pressable
              style={[styles.editAvatar, { backgroundColor: colors.background }]}
            >
              <Ionicons name="camera" size={16} color={colors.primary} />
            </Pressable>
          </View>

          <Text style={styles.userName}>{user?.name || 'Nature Lover'}</Text>
          <Text style={styles.userPhone}>{user?.phoneNumber || '+1 234 567 8900'}</Text>

          <View style={styles.statusBadge}>
            <View style={styles.statusDot} />
            <Text style={styles.statusText}>{user?.status || 'Available'}</Text>
          </View>
        </View>

        {/* Stats */}
        <View style={styles.statsContainer}>
          <StatItem value="234" label="Chats" />
          <View style={styles.statsDivider} />
          <StatItem value="12" label="Groups" />
          <View style={styles.statsDivider} />
          <StatItem value="1.2k" label="Media" />
        </View>
      </LinearGradient>

      {/* Bio Card */}
      <Animated.View
        entering={FadeInDown.delay(100).duration(300)}
        style={styles.bioContainer}
      >
        <Card variant="elevated" style={{ marginHorizontal: 16 }}>
          <View style={styles.bioHeader}>
            <Text style={[styles.bioTitle, { color: colors.text }]}>Bio</Text>
            <Pressable>
              <Ionicons name="pencil" size={18} color={colors.primary} />
            </Pressable>
          </View>
          <Text style={[styles.bioText, { color: colors.textSecondary }]}>
            {user?.bio || 'Hey there! I am using Forest Chat 🌿'}
          </Text>
        </Card>
      </Animated.View>

      {/* Settings Sections */}
      {settingsSections.map((section, sectionIndex) => (
        <Animated.View
          key={section.title}
          entering={FadeInDown.delay(200 + sectionIndex * 100).duration(300)}
          style={styles.section}
        >
          <Text style={[styles.sectionTitle, { color: colors.textSecondary }]}>
            {section.title}
          </Text>
          <Card variant="default" style={{ marginHorizontal: 16 }}>
            {section.items.map((item, index) => (
              <SettingsItem
                key={item.label}
                icon={item.icon as keyof typeof Ionicons.glyphMap}
                label={item.label}
                value={item.value}
                isToggle={item.isToggle}
                toggleValue={item.value as boolean}
                onToggle={item.onToggle}
                onPress={item.onPress}
                showDivider={index < section.items.length - 1}
              />
            ))}
          </Card>
        </Animated.View>
      ))}

      {/* Logout Button */}
      <Animated.View
        entering={FadeInDown.delay(500).duration(300)}
        style={styles.logoutContainer}
      >
        <Pressable
          style={[styles.logoutButton, { backgroundColor: colors.errorLight }]}
          onPress={handleLogout}
        >
          <Ionicons name="log-out-outline" size={22} color={colors.error} />
          <Text style={[styles.logoutText, { color: colors.error }]}>
            Sign Out
          </Text>
        </Pressable>
      </Animated.View>
    </ScrollView>
  );
}

function StatItem({ value, label }: { value: string; label: string }) {
  return (
    <View style={styles.statItem}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

function SettingsItem({
  icon,
  label,
  value,
  isToggle,
  toggleValue,
  onToggle,
  onPress,
  showDivider,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  value?: string | boolean;
  isToggle?: boolean;
  toggleValue?: boolean;
  onToggle?: (value: boolean) => void;
  onPress?: () => void;
  showDivider?: boolean;
}) {
  const { colors } = useTheme();

  const handlePress = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress?.();
  };

  return (
    <>
      <Pressable
        style={styles.settingsItem}
        onPress={!isToggle ? handlePress : undefined}
      >
        <View style={[styles.settingsIconContainer, { backgroundColor: colors.tintLight }]}>
          <Ionicons name={icon} size={20} color={colors.primary} />
        </View>
        <Text style={[styles.settingsLabel, { color: colors.text }]}>
          {label}
        </Text>
        {isToggle ? (
          <Switch
            value={toggleValue}
            onValueChange={onToggle}
            trackColor={{ false: colors.border, true: colors.primaryLight }}
            thumbColor={toggleValue ? colors.primary : colors.backgroundTertiary}
          />
        ) : (
          <View style={styles.settingsRight}>
            {typeof value === 'string' && (
              <Text style={[styles.settingsValue, { color: colors.textTertiary }]}>
                {value}
              </Text>
            )}
            <Ionicons
              name="chevron-forward"
              size={18}
              color={colors.textTertiary}
            />
          </View>
        )}
      </Pressable>
      {showDivider && (
        <View
          style={[styles.divider, { backgroundColor: colors.borderLight }]}
        />
      )}
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 24,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
  },
  profileSection: {
    alignItems: 'center',
    marginBottom: 24,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  editAvatar: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  userName: {
    fontSize: 24,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 4,
  },
  userPhone: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 12,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#22c55e',
    marginRight: 8,
  },
  statusText: {
    fontSize: 13,
    color: '#fff',
    fontWeight: '500',
  },
  statsContainer: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 20,
    padding: 16,
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 20,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  statsDivider: {
    width: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    marginHorizontal: 16,
  },
  bioContainer: {
    marginTop: -16,
    paddingTop: 24,
  },
  bioHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  bioTitle: {
    fontSize: 14,
    fontWeight: '600',
  },
  bioText: {
    fontSize: 15,
    lineHeight: 22,
  },
  section: {
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 8,
    marginHorizontal: 20,
  },
  settingsItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  settingsIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  settingsLabel: {
    flex: 1,
    fontSize: 16,
  },
  settingsRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingsValue: {
    fontSize: 14,
    marginRight: 8,
  },
  divider: {
    height: 1,
    marginLeft: 60,
  },
  logoutContainer: {
    marginTop: 32,
    paddingHorizontal: 16,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 16,
    gap: 8,
  },
  logoutText: {
    fontSize: 16,
    fontWeight: '600',
  },
});