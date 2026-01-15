import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ImageBackground,
} from 'react-native';
import { router } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  withSpring,
  FadeInDown,
  FadeIn,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { Button } from '@/components/ui/Button';
import { useAuthStore } from '@/store/useAuthStore';
import { Colors } from '@/constants/Colors';

const { width, height } = Dimensions.get('window');

export default function SplashScreen() {
  const { isAuthenticated } = useAuthStore();
  const logoScale = useSharedValue(0);
  const logoOpacity = useSharedValue(0);

  useEffect(() => {
    logoOpacity.value = withTiming(1, { duration: 800 });
    logoScale.value = withSpring(1, { damping: 12 });

    if (isAuthenticated) {
      const timer = setTimeout(() => {
        router.replace('/(tabs)');
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [isAuthenticated]);

  const logoAnimatedStyle = useAnimatedStyle(() => ({
    opacity: logoOpacity.value,
    transform: [{ scale: logoScale.value }],
  }));

  const handleGetStarted = () => {
    router.push('/(auth)/phone');
  };

  return (
    <ImageBackground
      source={{
        uri: 'https://source.unsplash.com/featured/1200x800/?forest,nature,green',
      }}
      style={styles.container}
      resizeMode="cover"
    >
      <LinearGradient
        colors={['rgba(5, 150, 105, 0.3)', 'rgba(0, 0, 0, 0.85)']}
        style={styles.gradient}
      >
        <View style={styles.content}>
          {/* Logo Section */}
          <Animated.View style={[styles.logoContainer, logoAnimatedStyle]}>
            <LinearGradient
              colors={Colors.gradients.forest as [string, string, ...string[]]}
              style={styles.logoGradient}
            >
              <Ionicons name="leaf" size={48} color="#fff" />
            </LinearGradient>
          </Animated.View>

          <Animated.Text
            entering={FadeIn.delay(300).duration(600)}
            style={styles.title}
          >
            Forest Chat
          </Animated.Text>

          <Animated.Text
            entering={FadeIn.delay(500).duration(600)}
            style={styles.subtitle}
          >
            Connect with nature, connect with people
          </Animated.Text>

          {/* Features */}
          <Animated.View
            entering={FadeInDown.delay(700).duration(500)}
            style={styles.featuresContainer}
          >
            <FeatureItem
              icon="shield-checkmark"
              text="End-to-end encrypted"
              delay={800}
            />
            <FeatureItem
              icon="flash"
              text="Lightning fast messaging"
              delay={900}
            />
            <FeatureItem
              icon="people"
              text="Group chats & media sharing"
              delay={1000}
            />
          </Animated.View>

          {/* CTA Section */}
          {!isAuthenticated && (
            <Animated.View
              entering={FadeInDown.delay(1100).duration(500)}
              style={styles.ctaContainer}
            >
              <Button
                title="Get Started"
                onPress={handleGetStarted}
                icon="arrow-forward"
                iconPosition="right"
                fullWidth
                size="lg"
              />
              <Text style={styles.termsText}>
                By continuing, you agree to our{' '}
                <Text style={styles.linkText}>Terms of Service</Text> and{' '}
                <Text style={styles.linkText}>Privacy Policy</Text>
              </Text>
            </Animated.View>
          )}

          {/* Loading indicator for authenticated users */}
          {isAuthenticated && (
            <Animated.View
              entering={FadeIn.delay(800)}
              style={styles.loadingContainer}
            >
              <View style={styles.loadingDots}>
                <LoadingDot delay={0} />
                <LoadingDot delay={200} />
                <LoadingDot delay={400} />
              </View>
            </Animated.View>
          )}
        </View>

        {/* Decorative elements */}
        <View style={styles.decorativeContainer}>
          <Animated.View
            entering={FadeIn.delay(300)}
            style={[styles.decorativeCircle, styles.circle1]}
          />
          <Animated.View
            entering={FadeIn.delay(500)}
            style={[styles.decorativeCircle, styles.circle2]}
          />
        </View>
      </LinearGradient>
    </ImageBackground>
  );
}

function FeatureItem({
  icon,
  text,
  delay,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  text: string;
  delay: number;
}) {
  return (
    <Animated.View
      entering={FadeInDown.delay(delay).duration(400)}
      style={styles.featureItem}
    >
      <View style={styles.featureIconContainer}>
        <Ionicons name={icon} size={20} color="#10b981" />
      </View>
      <Text style={styles.featureText}>{text}</Text>
    </Animated.View>
  );
}

function LoadingDot({ delay }: { delay: number }) {
  const scale = useSharedValue(1);

  useEffect(() => {
    const animate = () => {
      scale.value = withDelay(
        delay,
        withTiming(1.5, { duration: 500 }, () => {
          scale.value = withTiming(1, { duration: 500 });
        })
      );
    };

    animate();
    const interval = setInterval(animate, 1500);
    return () => clearInterval(interval);
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return <Animated.View style={[styles.loadingDot, animatedStyle]} />;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
    justifyContent: 'space-between',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32,
    paddingTop: 80,
  },
  logoContainer: {
    marginBottom: 24,
  },
  logoGradient: {
    width: 100,
    height: 100,
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#059669',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 12,
  },
  title: {
    fontSize: 42,
    fontWeight: '800',
    color: '#ffffff',
    marginBottom: 8,
    letterSpacing: -1,
  },
  subtitle: {
    fontSize: 18,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    marginBottom: 48,
  },
  featuresContainer: {
    width: '100%',
    marginBottom: 48,
  },
  featureItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  featureIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: 'rgba(16, 185, 129, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  featureText: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: '500',
  },
  ctaContainer: {
    width: '100%',
    position: 'absolute',
    bottom: 60,
    paddingHorizontal: 32,
  },
  termsText: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.6)',
    textAlign: 'center',
    marginTop: 16,
    lineHeight: 18,
  },
  linkText: {
    color: '#10b981',
    fontWeight: '600',
  },
  loadingContainer: {
    position: 'absolute',
    bottom: 100,
  },
  loadingDots: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  loadingDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#10b981',
    marginHorizontal: 4,
  },
  decorativeContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    overflow: 'hidden',
  },
  decorativeCircle: {
    position: 'absolute',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(16, 185, 129, 0.15)',
  },
  circle1: {
    width: 300,
    height: 300,
    top: -100,
    right: -100,
  },
  circle2: {
    width: 200,
    height: 200,
    bottom: 100,
    left: -80,
  },
});