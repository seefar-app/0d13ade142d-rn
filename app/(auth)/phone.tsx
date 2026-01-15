import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Pressable,
} from 'react-native';
import { router } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, { FadeInDown, FadeIn } from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useTheme } from '@/hooks/useTheme';
import { useAuthStore } from '@/store/useAuthStore';
import { Colors } from '@/constants/Colors';

export default function PhoneScreen() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { setPhoneNumber, sendOtp, isLoading } = useAuthStore();
  const [phone, setPhone] = useState('');
  const [countryCode, setCountryCode] = useState('+1');
  const [error, setError] = useState('');

  const handleContinue = async () => {
    if (phone.length < 10) {
      setError('Please enter a valid phone number');
      return;
    }

    setError('');
    setPhoneNumber(countryCode + phone);
    const success = await sendOtp();
    if (success) {
      router.push('/(auth)/otp');
    }
  };

  const formatPhoneNumber = (text: string) => {
    const cleaned = text.replace(/\D/g, '');
    if (cleaned.length <= 3) return cleaned;
    if (cleaned.length <= 6) return `${cleaned.slice(0, 3)} ${cleaned.slice(3)}`;
    return `${cleaned.slice(0, 3)} ${cleaned.slice(3, 6)} ${cleaned.slice(6, 10)}`;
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
        {/* Back Button */}
        <Pressable
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={24} color={colors.text} />
        </Pressable>

        {/* Header */}
        <Animated.View
          entering={FadeIn.duration(500)}
          style={styles.headerContainer}
        >
          <LinearGradient
            colors={Colors.gradients.forest as [string, string, ...string[]]}
            style={styles.iconContainer}
          >
            <Ionicons name="call" size={32} color="#fff" />
          </LinearGradient>
        </Animated.View>

        <Animated.Text
          entering={FadeInDown.delay(100).duration(400)}
          style={[styles.title, { color: colors.text }]}
        >
          Enter your phone number
        </Animated.Text>

        <Animated.Text
          entering={FadeInDown.delay(200).duration(400)}
          style={[styles.subtitle, { color: colors.textSecondary }]}
        >
          We'll send you a verification code to confirm your identity
        </Animated.Text>

        {/* Phone Input */}
        <Animated.View
          entering={FadeInDown.delay(300).duration(400)}
          style={styles.inputContainer}
        >
          <View style={styles.phoneRow}>
            <Pressable
              style={[
                styles.countryCodeContainer,
                { backgroundColor: colors.backgroundSecondary },
              ]}
            >
              <Text style={[styles.countryCode, { color: colors.text }]}>
                {countryCode}
              </Text>
              <Ionicons
                name="chevron-down"
                size={16}
                color={colors.textTertiary}
              />
            </Pressable>

            <View style={{ flex: 1 }}>
              <Input
                placeholder="Phone number"
                value={formatPhoneNumber(phone)}
                onChangeText={(text) => setPhone(text.replace(/\D/g, ''))}
                keyboardType="phone-pad"
                maxLength={12}
                error={error}
              />
            </View>
          </View>
        </Animated.View>

        {/* Info Card */}
        <Animated.View
          entering={FadeInDown.delay(400).duration(400)}
          style={[styles.infoCard, { backgroundColor: colors.tintLight }]}
        >
          <Ionicons
            name="shield-checkmark"
            size={24}
            color={colors.primary}
            style={{ marginRight: 12 }}
          />
          <Text style={[styles.infoText, { color: colors.primary }]}>
            Your phone number is encrypted and secure. We'll never share it with
            anyone.
          </Text>
        </Animated.View>

        {/* Continue Button */}
        <Animated.View
          entering={FadeInDown.delay(500).duration(400)}
          style={styles.buttonContainer}
        >
          <Button
            title="Continue"
            onPress={handleContinue}
            loading={isLoading}
            fullWidth
            size="lg"
            icon="arrow-forward"
            iconPosition="right"
            disabled={phone.length < 10}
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
  backButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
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
  inputContainer: {
    marginBottom: 24,
  },
  phoneRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  countryCodeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 18,
    borderRadius: 16,
    gap: 8,
  },
  countryCode: {
    fontSize: 16,
    fontWeight: '600',
  },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    marginBottom: 32,
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
  },
  buttonContainer: {
    marginTop: 'auto',
  },
});