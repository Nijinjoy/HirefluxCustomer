import { useMemo } from 'react';
import {
  FlatList,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Avatar,
  MenuRow,
  useFloatingTabBarSpace,
  type IconName,
} from '../../components';
import { APP_VERSION } from '../../config';
import { useAccount, useUser } from '../../providers';
import { colors, fonts } from '../../theme';
import {
  flattenMenu,
  type MenuGroupConfig,
  type MenuListItem,
  type MenuRowPosition,
} from '../../utils/menu';
import { COUNTRY_CODE, formatPhone } from '../../utils/phone';

export type ProfileSection =
  | 'PersonalInfo'
  | 'Bookings'
  | 'Addresses'
  | 'Reviews'
  | 'Support'
  | 'Settings';

type ProfileMenuRow = {
  icon: IconName;
  title: string;
  /** Screen to open; rows without one are display-only for now. */
  section?: ProfileSection;
  tone?: 'default' | 'danger';
};

type ProfileListItem = MenuListItem<ProfileMenuRow>;

const MENU: MenuGroupConfig<ProfileMenuRow>[] = [
  {
    key: 'account',
    title: 'Account',
    rows: [
      {
        key: 'personal',
        icon: 'user',
        title: 'Personal information',
        section: 'PersonalInfo',
      },
      {
        key: 'addresses',
        icon: 'home',
        title: 'Saved addresses',
        section: 'Addresses',
      },
    ],
  },
  {
    key: 'activity',
    title: 'Activity',
    rows: [
      {
        key: 'bookings',
        icon: 'calendar',
        title: 'My bookings',
        section: 'Bookings',
      },
      { key: 'reviews', icon: 'star', title: 'My reviews', section: 'Reviews' },
    ],
  },
  {
    key: 'more',
    title: 'More',
    rows: [
      {
        key: 'support',
        icon: 'help',
        title: 'Help & support',
        section: 'Support',
      },
      {
        key: 'settings',
        icon: 'settings',
        title: 'Settings',
        section: 'Settings',
      },
    ],
  },
  {
    key: 'danger',
    rows: [
      {
        key: 'logout',
        icon: 'logout',
        title: 'Log out',
        tone: 'danger',
      },
      {
        key: 'delete',
        icon: 'trash',
        title: 'Delete account',
        tone: 'danger',
      },
    ],
  },
];

type Props = {
  onOpen: (section: ProfileSection) => void;
};

export function ProfileScreen({ onOpen }: Props) {
  const insets = useSafeAreaInsets();
  const tabBarSpace = useFloatingTabBarSpace();
  const { name, phone, photoUri } = useUser();
  const { email } = useAccount();

  const displayName = name || 'Your name';
  const phoneText = phone ? `${COUNTRY_CODE} ${formatPhone(phone)}` : '';

  const items = useMemo(() => flattenMenu(MENU), []);

  function renderItem({ item }: { item: ProfileListItem }) {
    if (item.type === 'header') {
      return <Text style={styles.groupTitle}>{item.title}</Text>;
    }
    if (item.type === 'spacer') {
      return <View style={styles.groupSpacer} />;
    }
    const { row, position } = item;
    return (
      <View style={[styles.rowCard, POSITION_STYLE[position]]}>
        {(position === 'middle' || position === 'last') && (
          <View style={styles.divider} />
        )}
        <MenuRow
          icon={row.icon}
          title={row.title}
          tone={row.tone}
          onPress={row.section ? () => onOpen(row.section!) : undefined}
        />
      </View>
    );
  }

  const header = (
    <>
      <Text style={styles.title} accessibilityRole="header">
        Profile
      </Text>

      <Pressable
        onPress={() => onOpen('PersonalInfo')}
        accessibilityRole="button"
        accessibilityLabel={`${displayName}. Edit personal information`}
        style={({ pressed }) => [styles.hero, pressed && styles.pressed]}
      >
        <Avatar
          name={name}
          size={64}
          photo={photoUri ? { uri: photoUri } : undefined}
        />
        <View style={styles.heroBody}>
          <Text style={styles.heroName} numberOfLines={1}>
            {displayName}
          </Text>
          {!!phoneText && <Text style={styles.heroMeta}>{phoneText}</Text>}
          {!!email && (
            <Text style={styles.heroMeta} numberOfLines={1}>
              {email}
            </Text>
          )}
        </View>
        <View style={styles.editPill}>
          <Text style={styles.editText}>Edit</Text>
        </View>
      </Pressable>
    </>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <FlatList
        data={items}
        keyExtractor={item => item.key}
        renderItem={renderItem}
        ListHeaderComponent={header}
        ListFooterComponent={
          <Text style={styles.version}>Hireflux v{APP_VERSION}</Text>
        }
        contentContainerStyle={[
          styles.content,
          { paddingTop: insets.top + 12, paddingBottom: tabBarSpace + 8 },
        ]}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const ROW_RADIUS = 18;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  content: {
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 30,
    lineHeight: 38,
    fontFamily: fonts.extraBold,
    color: colors.textPrimary,
  },
  hero: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    marginTop: 18,
    padding: 16,
    borderRadius: 22,
    backgroundColor: colors.tealSoft,
  },
  pressed: {
    opacity: 0.85,
  },
  heroBody: {
    flex: 1,
  },
  heroName: {
    fontSize: 19,
    fontFamily: fonts.extraBold,
    color: colors.textPrimary,
  },
  heroMeta: {
    marginTop: 2,
    fontSize: 13,
    fontFamily: fonts.medium,
    color: colors.textSecondary,
  },
  editPill: {
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 999,
    backgroundColor: colors.white,
  },
  editText: {
    fontSize: 13,
    fontFamily: fonts.bold,
    color: colors.tealDeep,
  },
  groupTitle: {
    marginTop: 16,
    marginBottom: 8,
    marginLeft: 4,
    fontSize: 13,
    fontFamily: fonts.bold,
    letterSpacing: 0.8,
    textTransform: 'uppercase',
    color: colors.textSecondary,
  },
  groupSpacer: {
    height: 16,
  },
  rowCard: {
    overflow: 'hidden',
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.white,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    marginLeft: 70,
    backgroundColor: colors.border,
  },
  version: {
    marginTop: 24,
    textAlign: 'center',
    fontSize: 12,
    fontFamily: fonts.medium,
    color: colors.textSecondary,
  },
});

const POSITION_STYLE = StyleSheet.create<Record<MenuRowPosition, object>>({
  only: {
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderRadius: ROW_RADIUS,
  },
  first: {
    borderTopWidth: 1,
    borderTopLeftRadius: ROW_RADIUS,
    borderTopRightRadius: ROW_RADIUS,
  },
  middle: {},
  last: {
    borderBottomWidth: 1,
    borderBottomLeftRadius: ROW_RADIUS,
    borderBottomRightRadius: ROW_RADIUS,
  },
});
