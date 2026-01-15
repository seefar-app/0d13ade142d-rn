import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Image } from 'expo-image';
import { useTheme } from '@/hooks/useTheme';

interface AvatarProps {
  source?: string;
  name?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  showStatus?: boolean;
  isOnline?: boolean;
  onPress?: () => void;
}

export function Avatar({
  source,
  name,
  size = 'md',
  showStatus = false,
  isOnline = false,
  onPress,
}: AvatarProps) {
  const { colors } = useTheme();

  const sizes = {
    xs: 32,
    sm: 40,
    md: 48,
    lg: 64,
    xl: 96,
  };

  const statusSizes = {
    xs: 8,
    sm: 10,
    md: 12,
    lg: 16,
    xl: 20,
  };

  const fontSizes = {
    xs: 12,
    sm: 14,
    md: 18,
    lg: 24,
    xl: 36,
  };

  const currentSize = sizes[size];
  const statusSize = statusSizes[size];
  const fontSize = fontSizes[size];

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const Container = onPress ? Pressable : View;

  return (
    <Container
      onPress={onPress}
      style={[
        styles.container,
        {
          width: currentSize,
          height: currentSize,
          borderRadius: currentSize / 2,
          backgroundColor: colors.tintLight,
        },
      ]}
    >
      {source ? (
        <Image
          source={{ uri: source }}
          style={[
            styles.image,
            {
              width: currentSize,
              height: currentSize,
              borderRadius: currentSize / 2,
            },
          ]}
          contentFit="cover"
          transition={200}
        />
      ) : (
        <Text style={[styles.initials, { fontSize, color: colors.primary }]}>
          {name ? getInitials(name) : '?'}
        </Text>
      )}
      {showStatus && (
        <View
          style={[
            styles.status,
            {
              width: statusSize,
              height: statusSize,
              borderRadius: statusSize / 2,
              backgroundColor: isOnline ? colors.online : colors.offline,
              borderColor: colors.background,
              borderWidth: 2,
            },
          ]}
        />
      )}
    </Container>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  image: {},
  initials: {
    fontWeight: '600',
  },
  status: {
    position: 'absolute',
    bottom: 0,
    right: 0,
  },
});