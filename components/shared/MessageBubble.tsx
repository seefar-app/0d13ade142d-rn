import React, { useState } from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Image } from 'expo-image';
import { format } from 'date-fns';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  FadeInUp,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { useTheme } from '@/hooks/useTheme';
import { Message } from '@/types';

interface MessageBubbleProps {
  message: Message;
  isOwn: boolean;
  showAvatar?: boolean;
  senderName?: string;
  senderAvatar?: string;
  onLongPress?: (message: Message) => void;
  onImagePress?: (message: Message) => void;
  index: number;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function MessageBubble({
  message,
  isOwn,
  showAvatar = false,
  senderName,
  senderAvatar,
  onLongPress,
  onImagePress,
  index,
}: MessageBubbleProps) {
  const { colors, isDark } = useTheme();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.98);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1);
  };

  const handleLongPress = async () => {
    await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onLongPress?.(message);
  };

  const getStatusIcon = () => {
    switch (message.status) {
      case 'sending':
        return <Ionicons name="time-outline" size={14} color={colors.textTertiary} />;
      case 'sent':
        return <Ionicons name="checkmark" size={14} color={colors.textTertiary} />;
      case 'delivered':
        return <Ionicons name="checkmark-done" size={14} color={colors.textTertiary} />;
      case 'read':
        return <Ionicons name="checkmark-done" size={14} color={colors.primary} />;
      case 'failed':
        return <Ionicons name="alert-circle" size={14} color={colors.error} />;
      default:
        return null;
    }
  };

  if (message.isDeleted) {
    return (
      <Animated.View
        entering={FadeInUp.delay(index * 20).duration(200)}
        style={[
          styles.container,
          { alignSelf: isOwn ? 'flex-end' : 'flex-start' },
        ]}
      >
        <View
          style={[
            styles.deletedBubble,
            { backgroundColor: colors.backgroundTertiary },
          ]}
        >
          <Ionicons
            name="ban-outline"
            size={14}
            color={colors.textTertiary}
            style={{ marginRight: 6 }}
          />
          <Text style={[styles.deletedText, { color: colors.textTertiary }]}>
            {message.deletedForEveryone
              ? 'This message was deleted'
              : 'You deleted this message'}
          </Text>
        </View>
      </Animated.View>
    );
  }

  return (
    <Animated.View
      entering={FadeInUp.delay(index * 20).duration(200)}
      style={[
        styles.container,
        { alignSelf: isOwn ? 'flex-end' : 'flex-start' },
      ]}
    >
      <AnimatedPressable
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onLongPress={handleLongPress}
        style={[
          animatedStyle,
          styles.bubble,
          isOwn ? styles.ownBubble : styles.otherBubble,
          {
            backgroundColor: isOwn
              ? colors.messageSent
              : colors.messageReceived,
          },
          isOwn && isDark && { borderWidth: 1, borderColor: colors.border },
        ]}
      >
        {showAvatar && senderName && !isOwn && (
          <Text style={[styles.senderName, { color: colors.primary }]}>
            {senderName}
          </Text>
        )}

        {message.mediaUrl && message.mediaType === 'image' && (
          <Pressable onPress={() => onImagePress?.(message)}>
            <Image
              source={{ uri: message.mediaUrl }}
              style={styles.mediaImage}
              contentFit="cover"
              transition={200}
            />
          </Pressable>
        )}

        {message.content && (
          <Text style={[styles.content, { color: colors.text }]}>
            {message.content}
          </Text>
        )}

        <View style={styles.footer}>
          <Text style={[styles.time, { color: colors.textTertiary }]}>
            {format(message.timestamp, 'HH:mm')}
          </Text>
          {isOwn && <View style={styles.statusIcon}>{getStatusIcon()}</View>}
        </View>

        {message.reactions.length > 0 && (
          <View
            style={[
              styles.reactionsContainer,
              { backgroundColor: colors.background },
            ]}
          >
            {message.reactions.slice(0, 3).map((reaction, idx) => (
              <Text key={idx} style={styles.reaction}>
                {reaction.emoji}
              </Text>
            ))}
            {message.reactions.length > 3 && (
              <Text style={[styles.reactionCount, { color: colors.textSecondary }]}>
                +{message.reactions.length - 3}
              </Text>
            )}
          </View>
        )}
      </AnimatedPressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 2,
    marginHorizontal: 16,
    maxWidth: '80%',
  },
  bubble: {
    borderRadius: 20,
    padding: 12,
    minWidth: 80,
  },
  ownBubble: {
    borderBottomRightRadius: 4,
  },
  otherBubble: {
    borderBottomLeftRadius: 4,
  },
  senderName: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 4,
  },
  content: {
    fontSize: 16,
    lineHeight: 22,
  },
  mediaImage: {
    width: 220,
    height: 180,
    borderRadius: 12,
    marginBottom: 8,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    marginTop: 4,
  },
  time: {
    fontSize: 11,
  },
  statusIcon: {
    marginLeft: 4,
  },
  reactionsContainer: {
    position: 'absolute',
    bottom: -12,
    right: 8,
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 12,
    paddingHorizontal: 6,
    paddingVertical: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  reaction: {
    fontSize: 14,
    marginRight: 2,
  },
  reactionCount: {
    fontSize: 12,
    marginLeft: 2,
  },
  deletedBubble: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 20,
  },
  deletedText: {
    fontSize: 14,
    fontStyle: 'italic',
  },
});