import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  FadeInRight,
} from 'react-native-reanimated';
import { Avatar } from '@/components/ui/Avatar';
import { useTheme } from '@/hooks/useTheme';
import { Contact } from '@/types';

interface ContactItemProps {
  contact: Contact;
  onPress: () => void;
  index: number;
  showInvite?: boolean;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function ContactItem({
  contact,
  onPress,
  index,
  showInvite = false,
}: ContactItemProps) {
  const { colors } = useTheme();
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

  return (
    <AnimatedPressable
      entering={FadeInRight.delay(index * 30).duration(250)}
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        styles.container,
        animatedStyle,
        { backgroundColor: colors.background },
      ]}
    >
      <Avatar
        source={contact.avatar}
        name={contact.name}
        size="md"
        showStatus={contact.isOnApp}
        isOnline={contact.isOnApp}
      />
      <View style={styles.content}>
        <View style={styles.nameRow}>
          <Text style={[styles.name, { color: colors.text }]}>
            {contact.name}
          </Text>
          {contact.isFavorite && (
            <Ionicons
              name="star"
              size={14}
              color={colors.accent}
              style={{ marginLeft: 6 }}
            />
          )}
        </View>
        <Text style={[styles.phone, { color: colors.textSecondary }]}>
          {contact.phoneNumber}
        </Text>
      </View>
      {!contact.isOnApp && showInvite && (
        <View
          style={[styles.inviteButton, { backgroundColor: colors.tintLight }]}
        >
          <Text style={[styles.inviteText, { color: colors.primary }]}>
            Invite
          </Text>
        </View>
      )}
      {contact.isOnApp && (
        <Ionicons name="chatbubble-outline" size={22} color={colors.primary} />
      )}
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
  content: {
    flex: 1,
    marginLeft: 12,
  },
  nameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  name: {
    fontSize: 16,
    fontWeight: '500',
  },
  phone: {
    fontSize: 14,
    marginTop: 2,
  },
  inviteButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  inviteText: {
    fontSize: 13,
    fontWeight: '600',
  },
});