import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { FloatingTabBar } from '../components';
import {
  BookingsScreen,
  ExploreScreen,
  HomeScreen,
  MessagesScreen,
  ProfileScreen,
} from '../screens';
import { DASHBOARD_TABS, INITIAL_TAB, type TabName } from './routes';

type Props = {
  name: string;
};

export function DashboardTabs({ name }: Props) {
  const [tab, setTab] = useState<TabName>(INITIAL_TAB);

  return (
    <View style={styles.container}>
      {tab === 'home' && <HomeScreen name={name} />}
      {tab === 'explore' && <ExploreScreen />}
      {tab === 'bookings' && <BookingsScreen />}
      {tab === 'messages' && <MessagesScreen />}
      {tab === 'profile' && <ProfileScreen />}
      <FloatingTabBar tabs={DASHBOARD_TABS} activeKey={tab} onChange={setTab} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
