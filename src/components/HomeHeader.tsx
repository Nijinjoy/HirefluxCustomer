import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors, fonts } from '../theme';
import { Icon } from './Icon';
import { IconButton } from './IconButton';

type Props = {
  /** Short name of the place, e.g. "Home". Omit when no location is set. */
  locationLabel?: string;
  /** The address itself; shown on one line and truncated. */
  locationText?: string;
  onLocationPress?: () => void;
  notificationCount?: number;
  onNotificationsPress?: () => void;
};

export function HomeHeader({
  locationLabel,
  locationText,
  onLocationPress,
  notificationCount,
  onNotificationsPress,
}: Props) {
  const hasLocation = !!locationText;

  return (
    <View style={styles.row}>
      <Pressable
        onPress={onLocationPress}
        disabled={!onLocationPress}
        accessibilityRole="button"
        accessibilityLabel={
          hasLocation
            ? `Location: ${
                locationLabel ?? ''
              } ${locationText}. Change location`
            : 'Set your location'
        }
        style={({ pressed }) => [styles.location, pressed && styles.pressed]}
      >
        <View style={styles.pin}>
          <Icon name="pin" color={colors.tealDeep} size={22} />
        </View>
        <View style={styles.text}>
          <View style={styles.labelRow}>
            <Text style={styles.label} numberOfLines={1}>
              {hasLocation ? locationLabel ?? 'Your location' : 'Location'}
            </Text>
            <View style={styles.chevron}>
              <Icon
                name="chevronRight"
                color={colors.textSecondary}
                size={14}
                strokeWidth={2.5}
              />
            </View>
          </View>
          <Text
            style={styles.address}
            numberOfLines={1}
            accessibilityRole="header"
          >
            {hasLocation ? locationText : 'Set your location'}
          </Text>
        </View>
      </Pressable>
      <IconButton
        accessibilityLabel="Notifications"
        badge={notificationCount}
        onPress={onNotificationsPress}
      >
        <Icon name="bell" color={colors.textPrimary} size={22} />
      </IconButton>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  location: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  pressed: {
    opacity: 0.7,
  },
  pin: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.tealSoft,
  },
  text: {
    flex: 1,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  label: {
    fontSize: 13,
    fontFamily: fonts.semiBold,
    color: colors.textSecondary,
  },
  chevron: {
    transform: [{ rotate: '90deg' }],
  },
  address: {
    marginTop: 1,
    fontSize: 17,
    fontFamily: fonts.extraBold,
    color: colors.textPrimary,
  },
});
