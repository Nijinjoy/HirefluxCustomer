import { StyleSheet, Text, View } from 'react-native';
import { colors, fonts } from '../theme';
import { Avatar } from './Avatar';
import { Icon } from './Icon';
import { IconButton } from './IconButton';

type Props = {
  name: string;
  notificationCount?: number;
  onNotificationsPress?: () => void;
};

export function HomeHeader({
  name,
  notificationCount,
  onNotificationsPress,
}: Props) {
  return (
    <View style={styles.row}>
      <Avatar name={name} size={48} />
      <View style={styles.text}>
        <Text style={styles.hello}>Hello 👋</Text>
        <Text style={styles.name} numberOfLines={1} accessibilityRole="header">
          {name || 'there'}
        </Text>
      </View>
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
  },
  text: {
    flex: 1,
    marginLeft: 12,
  },
  hello: {
    fontSize: 13,
    fontFamily: fonts.medium,
    color: colors.textSecondary,
  },
  name: {
    marginTop: 1,
    fontSize: 18,
    fontFamily: fonts.extraBold,
    color: colors.textPrimary,
  },
});
