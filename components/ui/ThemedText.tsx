import { Text, TextProps, StyleSheet } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface ThemedTextProps extends TextProps {
  variant?: 'default' | 'secondary' | 'tertiary' | 'title' | 'subtitle' | 'caption';
  weight?: 'normal' | 'medium' | 'semibold' | 'bold';
}

export function ThemedText({
  style,
  variant = 'default',
  weight = 'normal',
  ...props
}: ThemedTextProps) {
  const { colors } = useTheme();

  const textColors = {
    default: colors.text,
    secondary: colors.textSecondary,
    tertiary: colors.textTertiary,
    title: colors.text,
    subtitle: colors.textSecondary,
    caption: colors.textTertiary,
  };

  const textSizes = {
    default: 16,
    secondary: 16,
    tertiary: 16,
    title: 24,
    subtitle: 18,
    caption: 12,
  };

  const fontWeights = {
    normal: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
  };

  return (
    <Text
      style={[
        {
          color: textColors[variant],
          fontSize: textSizes[variant],
          fontWeight: fontWeights[weight],
        },
        style,
      ]}
      {...props}
    />
  );
}