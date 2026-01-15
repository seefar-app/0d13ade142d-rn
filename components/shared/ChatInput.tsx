import React, { useState } from 'react';
import { View, TextInput, Pressable, StyleSheet, Platform } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';
import { Colors } from '@/constants/Colors';

interface ChatInputProps {
  onSend: (text: string) => void;
  onAttachPress?: () => void;
  onCameraPress?: () => void;
  onVoicePress?: () => void;
  placeholder?: string;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function ChatInput({
  onSend,
  onAttachPress,
  onCameraPress,
  onVoicePress,
  placeholder = 'Message',
}: ChatInputProps) {
  const { colors } = useTheme();
  const [message, setMessage] = useState('');
  const sendScale = useSharedValue(1);

  const animatedSendStyle = useAnimatedStyle(() => ({
    transform: [{ scale: sendScale.value }],
  }));

  const handleSend = async () => {
    if (message.trim()) {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      sendScale.value = withSpring(0.8, {}, () => {
        sendScale.value = withSpring(1);
      });
      onSend(message.trim());
      setMessage('');
    }
  };

  const hasText = message.trim().length > 0;

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.background, borderTopColor: colors.border },
      ]}
    >
      <Pressable onPress={onAttachPress} style={styles.iconButton}>
        <Ionicons name="attach" size={24} color={colors.icon} />
      </Pressable>

      <View
        style={[
          styles.inputContainer,
          { backgroundColor: colors.backgroundSecondary },
        ]}
      >
        <Pressable onPress={() => {}} style={styles.emojiButton}>
          <Ionicons name="happy-outline" size={24} color={colors.icon} />
        </Pressable>
        <TextInput
          style={[styles.input, { color: colors.text }]}
          placeholder={placeholder}
          placeholderTextColor={colors.textTertiary}
          value={message}
          onChangeText={setMessage}
          multiline
          maxLength={1000}
        />
        {!hasText && (
          <Pressable onPress={onCameraPress} style={styles.cameraButton}>
            <Ionicons name="camera-outline" size={24} color={colors.icon} />
          </Pressable>
        )}
      </View>

      {hasText ? (
        <AnimatedPressable
          onPress={handleSend}
          style={[styles.sendButton, animatedSendStyle]}
        >
          <LinearGradient
            colors={Colors.gradients.primary as [string, string, ...string[]]}
            style={styles.sendGradient}
          >
            <Ionicons name="send" size={20} color="#fff" />
          </LinearGradient>
        </AnimatedPressable>
      ) : (
        <Pressable onPress={onVoicePress} style={styles.voiceButton}>
          <LinearGradient
            colors={Colors.gradients.primary as [string, string, ...string[]]}
            style={styles.sendGradient}
          >
            <Ionicons name="mic" size={20} color="#fff" />
          </LinearGradient>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 8,
    paddingVertical: 8,
    borderTopWidth: 1,
    paddingBottom: Platform.OS === 'ios' ? 24 : 8,
  },
  iconButton: {
    padding: 8,
  },
  inputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'flex-end',
    borderRadius: 24,
    marginHorizontal: 8,
    paddingHorizontal: 4,
    minHeight: 48,
    maxHeight: 120,
  },
  emojiButton: {
    padding: 8,
  },
  input: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 12,
    paddingHorizontal: 4,
    maxHeight: 100,
  },
  cameraButton: {
    padding: 8,
  },
  sendButton: {},
  voiceButton: {},
  sendGradient: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
});