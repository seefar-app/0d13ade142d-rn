import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { format, isToday, isYesterday } from 'date-fns';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  FadeInRight,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { useTheme } from '@/hooks/useTheme';
import { Conversation } from '@/types';
import { useStore } from '@/store/useStore';

interface ConversationItemProps {
  conversation: Conversation;
  onPress: () => void;
  onLongPress?: () => void;
  index: number;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function ConversationItem({
  conversation,
  onPress,
  onLongPress,
  index,
}: ConversationItemProps) {
  const { colors } = useTheme();
  const { contacts } = useStore();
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
    onLongPress?.();
  };

  const formatTime = (date: Date) => {
    if (isToday(date)) {
      return format(date, 'HH:mm');
    }
    if (isYesterday(date)) {
      return 'Yesterday';
    }
    return format(date, 'dd/MM/yy');
  };

  const getAvatarSource = () => {
    if (conversation.isGroup) {
      return conversation.groupAvatar;
    }
    const participantId = conversation.participants.find((p) => p !== 'user_1');
    const contact = contacts.find((c) => c.id === participantId);
    return contact?.avatar;
  };

  return (
    <AnimatedPressable
      entering={FadeInRight.delay(index * 50).duration(300)}
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onLongPress={handleLongPress}
      style={[
        styles.container,
        animatedStyle,
        { backgroundColor: colors.background },
      ]}
    >
      <View style={styles.avatarContainer}>
        <Avatar
          source={getAvatarSource()}
          name={conversation.name}
          size="lg"
          showStatus={!conversation.isGroup}
          isOnline={true}
        />
        {conversation.isGroup && (
          <View
            style={[styles.groupBadge, { backgroundColor: colors.primary }]}
          >
            <Ionicons name="people" size={10} color="#fff" />
          </View>
        )}
      </View>

      <View style={styles.content}>
        <View style={styles.header}>
          <View style={styles.nameContainer}>
            {conversation.isPinned && (
              <Ionicons
                name="pin"
                size={14}
                color={colors.primary}
                style={{ marginRight: 4 }}
              />
            )}
            <Text
              style={[
                styles.name,
                { color: colors.text },
                conversation.unreadCount > 0 && styles.nameBold,
              ]}
              numberOfLines={1}
            >
              {conversation.name}
            </Text>
          </View>
          <View style={styles.timeContainer}>
            {conversation.isMuted && (
              <Ionicons
                name="volume-mute"
                size={14}
                color={colors.textTertiary}
                style={{ marginRight: 4 }}
              />
            )}
            <Text
              style={[
                styles.time,
                {
                  color:
                    conversation.unreadCount > 0
                      ? colors.primary
                      : colors.textTertiary,
                },
              ]}
            >
              {formatTime(conversation.lastMessageTime)}
            </Text>
          </View>
        </View>

        <View style={styles.messageRow}>
          <Text
            style={[
              styles.lastMessage,
              {
                color:
                  conversation.unreadCount > 0
                    ? colors.text
                    : colors.textSecondary,
              },
              conversation.unreadCount > 0 && styles.messageBold,
            ]}
            numberOfLines={1}
          >
            {conversation.lastMessage}
          </Text>
          {conversation.unreadCount > 0 && (
            <Badge count={conversation.unreadCount} variant="primary" />
          )}
        </View>
      </View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  avatarContainer: {
    position: 'relative',
  },
  groupBadge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  },
  content: {
    flex: 1,
    marginLeft: 12,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  nameContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '500',
  },
  nameBold: {
    fontWeight: '700',
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  time: {
    fontSize: 12,
  },
  messageRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  lastMessage: {
    fontSize: 14,
    flex: 1,
    marginRight: 8,
  },
  messageBold: {
    fontWeight: '500',
  },
});