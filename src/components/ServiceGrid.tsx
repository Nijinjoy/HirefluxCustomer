import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fonts } from '../theme';
import type { ServiceCategory } from '../types/service';
import { Icon } from './Icon';

type Props = {
  services: ServiceCategory[];
  onPress?: (service: ServiceCategory) => void;
  onMorePress?: () => void;
};

const TILE = 60;

export function ServiceGrid({ services, onPress, onMorePress }: Props) {
  return (
    <View style={styles.grid}>
      {services.map(service => (
        <Pressable
          key={service.id}
          onPress={() => onPress?.(service)}
          accessibilityRole="button"
          accessibilityLabel={service.label}
          style={({ pressed }) => [styles.cell, pressed && styles.pressed]}
        >
          <View style={styles.tile}>
            <Text style={styles.emoji}>{service.emoji}</Text>
          </View>
          <Text style={styles.label} numberOfLines={1}>
            {service.label}
          </Text>
        </Pressable>
      ))}
      <Pressable
        onPress={onMorePress}
        accessibilityRole="button"
        accessibilityLabel="More services"
        style={({ pressed }) => [styles.cell, pressed && styles.pressed]}
      >
        <View style={[styles.tile, styles.moreTile]}>
          <Icon name="grid" color={colors.tealMid} size={24} />
        </View>
        <Text style={styles.label}>More</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    rowGap: 16,
  },
  cell: {
    width: '25%',
    alignItems: 'center',
  },
  pressed: {
    opacity: 0.7,
    transform: [{ scale: 0.96 }],
  },
  tile: {
    width: TILE,
    height: TILE,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    boxShadow: '0px 6px 14px rgba(6, 81, 79, 0.08)',
  },
  moreTile: {
    backgroundColor: colors.tealSoft,
    borderColor: colors.tealSoft,
  },
  emoji: {
    fontSize: 28,
  },
  label: {
    marginTop: 8,
    fontSize: 12,
    fontFamily: fonts.semiBold,
    color: colors.textPrimary,
  },
});
