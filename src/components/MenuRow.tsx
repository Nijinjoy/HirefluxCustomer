import type { ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fonts } from '../theme';
import { Icon, type IconName } from './Icon';

type Props = {
  icon: IconName;
  title: string;
  subtitle?: string;
  onPress?: () => void;
  /** Replaces the chevron, e.g. a Switch. */
  right?: ReactNode;
  tone?: 'default' | 'danger';
};

const DANGER = '#B42318';

export function MenuRow({
  icon,
  title,
  subtitle,
  onPress,
  right,
  tone = 'default',
}: Props) {
  const danger = tone === 'danger';
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityLabel={subtitle ? `${title}, ${subtitle}` : title}
      style={({ pressed }) => [styles.row, pressed && styles.pressed]}
    >
      <View style={[styles.iconWrap, danger && styles.iconWrapDanger]}>
        <Icon name={icon} size={20} color={danger ? DANGER : colors.tealDeep} />
      </View>
      <View style={styles.body}>
        <Text style={[styles.title, danger && styles.titleDanger]}>
          {title}
        </Text>
        {!!subtitle && (
          <Text style={styles.subtitle} numberOfLines={1}>
            {subtitle}
          </Text>
        )}
      </View>
      {right ??
        (onPress && (
          <Icon name="chevronRight" size={18} color={colors.textSecondary} />
        ))}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  pressed: {
    backgroundColor: colors.background,
  },
  iconWrap: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.tealSoft,
  },
  iconWrapDanger: {
    backgroundColor: '#FDECEC',
  },
  body: {
    flex: 1,
  },
  title: {
    fontSize: 15,
    fontFamily: fonts.semiBold,
    color: colors.textPrimary,
  },
  titleDanger: {
    color: DANGER,
  },
  subtitle: {
    marginTop: 2,
    fontSize: 13,
    fontFamily: fonts.medium,
    color: colors.textSecondary,
  },
});
