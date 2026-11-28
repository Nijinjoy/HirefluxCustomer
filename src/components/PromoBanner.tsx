import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fonts, gradients } from '../theme';
import { Icon } from './Icon';

type Props = {
  eyebrow: string;
  title: string;
  cta: string;
  emoji: string;
  onPress?: () => void;
};

export function PromoBanner({ eyebrow, title, cta, emoji, onPress }: Props) {
  return (
    <View style={styles.card}>
      <View style={styles.glow} />
      <View style={styles.copy}>
        <Text style={styles.eyebrow}>{eyebrow}</Text>
        <Text style={styles.title}>{title}</Text>
        <Pressable
          onPress={onPress}
          accessibilityRole="button"
          accessibilityLabel={cta}
          style={({ pressed }) => [styles.cta, pressed && styles.pressed]}
        >
          <Icon name="calendar" color={colors.white} size={16} />
          <Text style={styles.ctaText}>{cta}</Text>
        </Pressable>
      </View>
      <Text style={styles.emoji} accessible={false}>
        {emoji}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 150,
    padding: 18,
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: colors.tealMid,
    backgroundImage: gradients.splash,
  },
  glow: {
    position: 'absolute',
    right: -40,
    top: -40,
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
  },
  copy: {
    flex: 1,
  },
  eyebrow: {
    fontSize: 12,
    fontFamily: fonts.bold,
    color: '#FFD3BF',
  },
  title: {
    marginTop: 4,
    fontSize: 19,
    lineHeight: 25,
    fontFamily: fonts.extraBold,
    color: colors.white,
  },
  cta: {
    marginTop: 14,
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    height: 38,
    paddingHorizontal: 16,
    borderRadius: 19,
    backgroundColor: colors.accent,
  },
  pressed: {
    opacity: 0.85,
  },
  ctaText: {
    fontSize: 14,
    fontFamily: fonts.bold,
    color: colors.white,
  },
  emoji: {
    marginLeft: 8,
    fontSize: 84,
  },
});
