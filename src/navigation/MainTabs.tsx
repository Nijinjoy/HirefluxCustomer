import {
  createBottomTabNavigator,
  type BottomTabBarProps,
} from '@react-navigation/bottom-tabs';
import { useNavigation } from '@react-navigation/native';
import { FloatingTabBar } from '../components';
import { colors } from '../theme';
import { useUser } from '../providers';
import {
  BookingsScreen,
  ExploreScreen,
  HomeScreen,
  MessagesScreen,
  ProfileScreen,
} from '../screens';
import { MAIN_TABS, type TabName } from './tabs';
import type { MainTabParamList } from './types';

const Tab = createBottomTabNavigator<MainTabParamList>();

const TAB_SCREEN_OPTIONS = {
  headerShown: false,
  lazy: false,
  sceneStyle: { backgroundColor: colors.white },
};

function renderTabBar({ state, navigation }: BottomTabBarProps) {
  return (
    <FloatingTabBar
      tabs={MAIN_TABS}
      activeKey={state.routes[state.index].name as TabName}
      onChange={key => navigation.navigate(key)}
    />
  );
}

function HomeTab() {
  const { name } = useUser();
  const navigation = useNavigation();
  return (
    <HomeScreen
      name={name}
      onViewAllServices={category =>
        navigation.navigate('PopularServices', { category })
      }
      onViewProfile={worker =>
        navigation.navigate('WorkerProfile', { workerId: worker.id })
      }
    />
  );
}

function MessagesTab() {
  const navigation = useNavigation();
  return (
    <MessagesScreen
      onOpenChat={conversation =>
        navigation.navigate('Chat', { conversationId: conversation.id })
      }
    />
  );
}

export function MainTabs() {
  return (
    <Tab.Navigator tabBar={renderTabBar} screenOptions={TAB_SCREEN_OPTIONS}>
      <Tab.Screen name="Home" component={HomeTab} />
      <Tab.Screen name="Explore" component={ExploreScreen} />
      <Tab.Screen name="Bookings" component={BookingsScreen} />
      <Tab.Screen name="Messages" component={MessagesTab} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
