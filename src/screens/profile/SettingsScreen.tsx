import {
  Alert,
  Linking,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { MenuGroup, MenuRow, ScreenHeader } from '../../components';
import { APP_VERSION, PRIVACY_POLICY_URL, TERMS_URL } from '../../config';
import { useAccount } from '../../providers';
import { colors, fonts } from '../../theme';
import type { NotificationSettings } from '../../types/account';

type Props = {
  onBack: () => void;
};

const NOTIFICATION_ROWS: {
  key: keyof NotificationSettings;
  title: string;
  subtitle: string;
}[] = [
  {
    key: 'quotes',
    title: 'New quotes',
    subtitle: 'When a worker quotes on your job',
  },
  {
    key: 'bookingUpdates',
    title: 'Booking updates',
    subtitle: 'Confirmations, start and completion',
  },
  { key: 'messages', title: 'Messages', subtitle: 'Chats from workers' },
  {
    key: 'offers',
    title: 'Offers & tips',
    subtitle: 'Discounts and seasonal deals',
  },
];

export function SettingsScreen({ onBack }: Props) {
  const insets = useSafeAreaInsets();
  const { notifications, setNotification } = useAccount();

  return (
    <View style={styles.container}>
      <ScreenHeader title="Settings" onBack={onBack} />
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingBottom: insets.bottom + 24 },
        ]}
      >
        <MenuGroup title="Notifications">
          {NOTIFICATION_ROWS.map(row => (
            <MenuRow
              key={row.key}
              icon="bell"
              title={row.title}
              subtitle={row.subtitle}
              right={
                <Switch
                  value={notifications[row.key]}
                  onValueChange={on => setNotification(row.key, on)}
                  trackColor={{ true: colors.tealMid, false: colors.border }}
                  thumbColor={colors.white}
                  ios_backgroundColor={colors.border}
                  accessibilityLabel={row.title}
                />
              }
            />
          ))}
        </MenuGroup>

        <MenuGroup title="Preferences">
          <MenuRow
            icon="grid"
            title="Language"
            subtitle="English"
            onPress={() =>
              Alert.alert('Language', 'More languages are coming soon.')
            }
          />
        </MenuGroup>

        <MenuGroup title="Legal">
          <MenuRow
            icon="shield"
            title="Privacy policy"
            onPress={() => Linking.openURL(PRIVACY_POLICY_URL)}
          />
          <MenuRow
            icon="document"
            title="Terms of service"
            onPress={() => Linking.openURL(TERMS_URL)}
          />
        </MenuGroup>

        <MenuGroup title="Account">
          <MenuRow icon="trash" title="Delete account" tone="danger" />
        </MenuGroup>

        <Text style={styles.version}>Hireflux v{APP_VERSION}</Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  content: {
    paddingHorizontal: 20,
  },
  version: {
    marginTop: 24,
    textAlign: 'center',
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.textSecondary,
  },
});
