import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withTiming,
  withDelay,
  withSequence,
} from 'react-native-reanimated';
import { useTheme } from '@/hooks/useTheme';

export function TypingIndicator() {
  const { colors } = useTheme();
  const dot1 = useSharedValue(0);
  const dot2 = useSharedValue(0);
  const dot3 = useSharedValue(0);

  useEffect(() => {
    const animateDot = (dotValue: Animated.SharedValue<number>, delay: number) => {
      dotValue.value = withRepeat(
        withDelay(
          delay,
          withSequence(
            withTiming(1, { duration: 300 }),
            withTiming(0, { duration: 300 })
          )
        ),
        -1,
        false
      );
    };

    animateDot(dot1, 0);
    animateDot(dot2, 200);
    animateDot(dot3, 400);
  }, []);

  const createDotStyle = (dotValue: Animated.SharedValue<number>) =>
    useAnimatedStyle(() => ({
      opacity: 0.3 + dotValue.value * 0.7,
      transform: [{ scale: 0.8 + dotValue.value * 0.4 }],
    }));

  const dot1Style = createDotStyle(dot1);
  const dot2Style = createDotStyle(dot2);
  const dot3Style = createDotStyle(dot3);

  return (
    <View
      style={[styles.container, { backgroundColor: colors.messageReceived }]}
    >
      <Animated.View
        style={[styles.dot, { backgroundColor: colors.primary }, dot1Style]}
      />
      <Animated.View
        style={[styles.dot, { backgroundColor: colors.primary }, dot2Style]}
      />
      <Animated.View
        style={[styles.dot, { backgroundColor: colors.primary }, dot3Style]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 20,
    borderBottomLeftRadius: 4,
    marginLeft: 16,
    marginVertical: 4,
    alignSelf: 'flex-start',
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginHorizontal: 2,
  },
});