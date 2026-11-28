import { ReactNode } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  View,
  TextStyle,
  ViewStyle,
} from 'react-native';
import { colors, fonts, gradients } from '../theme';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost';
export type ButtonSize = 'sm' | 'md' | 'lg';

type Props = {
  title: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  style?: StyleProp<ViewStyle>;
  labelStyle?: StyleProp<TextStyle>;
  testID?: string;
};

export function Button({
  title,
  onPress,
  variant = 'primary',
  size = 'lg',
  loading = false,
  disabled = false,
  fullWidth = true,
  leftIcon,
  rightIcon,
  style,
  labelStyle,
  testID,
}: Props) {
  const isDisabled = disabled || loading;

  return (
    <Pressable
      testID={testID}
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{ disabled: isDisabled, busy: loading }}
      style={({ pressed }) => [
        styles.base,
        sizeStyles[size],
        variantStyles[variant],
        !fullWidth && styles.inline,
        pressed && styles.pressed,
        isDisabled && styles.disabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={spinnerColors[variant]} />
      ) : (
        <View style={styles.content}>
          {leftIcon}
          <Text
            style={[
              styles.label,
              labelSizes[size],
              labelColors[variant],
              labelStyle,
            ]}
            numberOfLines={1}
          >
            {title}
          </Text>
          {rightIcon}
        </View>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  inline: {
    alignSelf: 'flex-start',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
  disabled: {
    opacity: 0.5,
  },
  label: {
    fontFamily: fonts.bold,
  },
});

const sizeStyles = StyleSheet.create({
  sm: { height: 40, paddingHorizontal: 16, borderRadius: 12 },
  md: { height: 48, paddingHorizontal: 20, borderRadius: 14 },
  lg: { height: 56, paddingHorizontal: 24, borderRadius: 16 },
});

const labelSizes = StyleSheet.create({
  sm: { fontSize: 14 },
  md: { fontSize: 15 },
  lg: { fontSize: 16 },
});

const variantStyles = StyleSheet.create({
  primary: {
    backgroundColor: colors.tealMid,
    backgroundImage: gradients.brand,
    boxShadow: '0px 8px 20px rgba(14, 135, 131, 0.30)',
  },
  secondary: {
    backgroundColor: colors.tealSoft,
  },
  outline: {
    backgroundColor: colors.white,
    borderWidth: 1.5,
    borderColor: colors.tealMid,
  },
  ghost: {
    backgroundColor: 'transparent',
  },
});

const labelColors = StyleSheet.create({
  primary: { color: colors.white },
  secondary: { color: colors.tealDeep },
  outline: { color: colors.tealMid },
  ghost: { color: colors.tealMid },
});

const spinnerColors: Record<ButtonVariant, string> = {
  primary: colors.white,
  secondary: colors.tealDeep,
  outline: colors.tealMid,
  ghost: colors.tealMid,
};
