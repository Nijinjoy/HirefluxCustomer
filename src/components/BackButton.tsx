import {
  Pressable,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import { colors } from '../theme';

export type BackButtonVariant = 'plain' | 'filled' | 'outline';

type Props = {
  onPress: () => void;
  variant?: BackButtonVariant;
  color?: string;
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
  testID?: string;
};

const SIZE = 44;

export function BackButton({
  onPress,
  variant = 'plain',
  color = colors.textPrimary,
  accessibilityLabel = 'Go back',
  style,
  testID,
}: Props) {
  return (
    <Pressable
      testID={testID}
      onPress={onPress}
      hitSlop={8}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => [
        styles.base,
        variantStyles[variant],
        pressed && styles.pressed,
        style,
      ]}
    >
      <View style={styles.arrow}>
        <View style={[styles.shaft, { backgroundColor: color }]} />
        <View style={[styles.head, { borderColor: color }]} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    width: SIZE,
    height: SIZE,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.6,
    transform: [{ scale: 0.94 }],
  },
  arrow: {
    width: 20,
    height: 16,
  },
  shaft: {
    position: 'absolute',
    top: 6.75,
    left: 1.5,
    width: 18,
    height: 2.5,
    borderRadius: 1.25,
  },
  head: {
    position: 'absolute',
    top: 3,
    left: 3,
    width: 10,
    height: 10,
    borderLeftWidth: 2.5,
    borderBottomWidth: 2.5,
    borderBottomLeftRadius: 1.5,
    transform: [{ rotate: '45deg' }],
  },
});

const variantStyles = StyleSheet.create({
  plain: {
    marginLeft: -12,
  },
  filled: {
    backgroundColor: colors.tealSoft,
  },
  outline: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },
});
