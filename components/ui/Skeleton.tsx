import React, { useEffect } from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  interpolate,
} from 'react-native-reanimated';
import { useTheme } from '@/hooks/useTheme';

interface SkeletonProps {
  width?: number | string;
  height?: number;
  borderRadius?: number;
  style?: ViewStyle;
}

export function Skeleton({
  width = '100%',
  height = 20,
  borderRadius = 8,
  style,
}: SkeletonProps) {
  const { colors } = useTheme();
  const shimmer = useSharedValue(0);

  useEffect(() => {
    shimmer.value = withRepeat(withTiming(1, { duration: 1500 }), -1, false);
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: interpolate(shimmer.value, [0, 0.5, 1], [0.3, 0.7, 0.3]),
  }));

  return (
    <Animated.View
      style={[
        styles.skeleton,
        animatedStyle,
        {
          width,
          height,
          borderRadius,
          backgroundColor: colors.backgroundTertiary,
        },
        style,
      ]}
    />
  );
}

export function ConversationSkeleton() {
  return (
    <View style={styles.conversationSkeleton}>
      <Skeleton width={56} height={56} borderRadius={28} />
      <View style={styles.conversationContent}>
        <Skeleton width="60%" height={18} />
        <Skeleton width="80%" height={14} style={{ marginTop: 8 }} />
      </View>
    </View>
  );
}

export function MessageSkeleton({ isOwn = false }: { isOwn?: boolean }) {
  return (
    <View
      style={[
        styles.messageSkeleton,
        { alignSelf: isOwn ? 'flex-end' : 'flex-start' },
      ]}
    >
      <Skeleton width={200} height={48} borderRadius={20} />
    </View>
  );
}

const styles = StyleSheet.create({
  skeleton: {},
  conversationSkeleton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  conversationContent: {
    flex: 1,
    marginLeft: 12,
  },
  messageSkeleton: {
    marginVertical: 4,
    marginHorizontal: 16,
  },
});