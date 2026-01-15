import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface BadgeProps {
  count?: number;
  variant?: 'primary' | 'success' | 'warning' | 'error' | 'info';
  size?: 'sm' | 'md' | 'lg';
  dot?: boolean;
}

export function Badge({
  count,
  variant = 'primary',
  size = 'md',
  dot = false,
}: BadgeProps) {
  const { colors } = useTheme();

  if (count === 0 && !dot) return null;

  const variantColors = {
    primary: colors.primary,
    success: colors.success,
    warning: colors.warning,
    error: colors.error,
    info: colors.info,
  };

  const sizes = {
    sm: { minWidth: 16, height: 16, fontSize: 10, padding: 2 },
    md: { minWidth: 20, height: 20, fontSize: 12, padding: 4 },
    lg: { minWidth: 24, height: 24, fontSize: 14, padding: 6 },
  };

  const currentSize = sizes[size];

  if (dot) {
    return (
      <View
        style={[
          styles.dot,
          {
            backgroundColor: variantColors[variant],
            width: currentSize.height / 2,
            height: currentSize.height / 2,
            borderRadius: currentSize.height / 4,
          },
        ]}
      />
    );
  }

  const displayCount = count && count > 99 ? '99+' : count?.toString();

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: variantColors[variant],
          minWidth: currentSize.minWidth,
          height: currentSize.height,
          paddingHorizontal: currentSize.padding,
          borderRadius: currentSize.height / 2,
        },
      ]}
    >
      <Text style={[styles.text, { fontSize: currentSize.fontSize }]}>
        {displayCount}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  text: {
    color: '#ffffff',
    fontWeight: '700',
  },
  dot: {},
});