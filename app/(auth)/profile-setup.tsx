import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import Animated, { FadeInDown, FadeIn } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import * as Haptics from 'expo-haptics';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useTheme } from '@/hooks/useTheme';
import { useAuthStore } from '@/store/useAuthStore';
import { Colors } from '@/constants/Colors';

export default function ProfileSetupScreen() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { setupProfile, isLoading } = useAuthStore();
  const [name, setName] = useState('');
  const [avatar, setAvatar] = useState<string | null>(null);
  const [error, setError] = useState('');

  const handlePickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      setAvatar(result.assets[0].uri);
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  const handleContinue = async () => {
    if (name.trim().length < 2) {
      setError('Please enter your name (at least 2 characters)');
      return;
    }

    setError('');
    const success = await setupProfile(name.trim(), avatar || undefined);
    if (success) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      router.replace('/(tabs)');
    }
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: insets.top + 20, paddingBottom: insets.bottom + 20 },
        ]}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <Animated.View
          entering={FadeIn.duration(500)}
          style={styles.headerContainer}
        >
          <LinearGradient
            colors={Colors.gradients.forest as [string, string, ...string[]]}
            style={styles.iconContainer}
          >
            <Ionicons name="person" size={32} color="#fff" />
          </LinearGradient>
        </Animated.View>

        <Animated.Text
          entering={FadeInDown.delay(100).duration(400)}
          style={[styles.title, { color: colors.text }]}
        >
          Set up your profile
        </Animated.Text>

        <Animated.Text
          entering={FadeInDown.delay(200).duration(400)}
          style={[styles.subtitle, { color: colors.textSecondary }]}
        >
          Add your name and a photo so friends can recognize you
        </Animated.Text>

        {/* Avatar Picker */}
        <Animated.View
          entering={FadeInDown.delay(300).duration(400)}
          style={styles.avatarContainer}
        >
          <Pressable onPress={handlePickImage} style={styles.avatarWrapper}>
            {avatar ? (
              <Image
                source={{ uri: avatar }}
                style={styles.avatar}
                contentFit="cover"
              />
            ) : (
              <LinearGradient
                colors={['#d1fae5', '#a7f3d0']}
                style={styles.avatarPlaceholder}
              >
                <Ionicons name="camera" size={40} color={colors.primary} />
              </LinearGradient>
            )}
            <View
              style={[
                styles.editBadge,
                { backgroundColor: colors.primary },
              ]}
            >
              <Ionicons name="add" size={16} color="#fff" />
            </View>
          </Pressable>
          <Text style={[styles.avatarHint, { color: colors.textTertiary }]}>
            Tap to add photo
          </Text>
        </Animated.View>

        {/* Name Input */}
        <Animated.View
          entering={FadeInDown.delay(400).duration(400)}
          style={styles.inputContainer}
        >
          <Input
            label="Your name"
            placeholder="Enter your name"
            value={name}
            onChangeText={setName}
            error={error}
            icon="person-outline"
            autoCapitalize="words"
            maxLength={50}
          />
        </Animated.View>

        {/* Tips */}
        <Animated.View
          entering={FadeInDown.delay(500).duration(400)}
          style={[styles.tipsCard, { backgroundColor: colors.backgroundSecondary }]}
        >
          <Text style={[styles.tipsTitle, { color: colors.text }]}>
            💡 Quick tip
          </Text>
          <Text style={[styles.tipsText, { color: colors.textSecondary }]}>
            Use your real name so your contacts can easily find and recognize
            you on Forest Chat.
          </Text>
        </Animated.View>

        {/* Continue Button */}
        <Animated.View
          entering={FadeInDown.delay(600).duration(400)}
          style={styles.buttonContainer}
        >
          <Button
            title="Complete Setup"
            onPress={handleContinue}
            loading={isLoading}
            fullWidth
            size="lg"
            icon="checkmark-circle"
            iconPosition="right"
            disabled={name.trim().length < 2}
          />
        </Animated.View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
  },
  headerContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 24,
    paddingHorizontal: 20,
  },
  avatarContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  avatarWrapper: {
    position: 'relative',
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
  },
  avatarPlaceholder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  editBadge: {
    position: 'absolute',
    bottom: 4,
    right: 4,
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#fff',
  },
  avatarHint: {
    fontSize: 13,
    marginTop: 12,
  },
  inputContainer: {
    marginBottom: 24,
  },
  tipsCard: {
    padding: 16,
    borderRadius: 16,
    marginBottom: 32,
  },
  tipsTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  tipsText: {
    fontSize: 14,
    lineHeight: 20,
  },
  buttonContainer: {
    marginTop: 'auto',
  },
});