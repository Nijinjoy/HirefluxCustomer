import { useCallback } from 'react';
import {
  DefaultTheme,
  NavigationContainer,
  type Theme,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useUser } from '../providers';
import {
  AddressesScreen,
  BookingsScreen,
  ChatScreen,
  NameScreen,
  OtpScreen,
  PersonalInfoScreen,
  PopularServicesScreen,
  RegisterScreen,
  ReviewsScreen,
  SettingsScreen,
  SplashScreen,
  SupportScreen,
  WelcomeScreen,
  WorkerProfileScreen,
} from '../screens';
import { ALL_WORKERS } from '../services/home';
import { MOCK_CONVERSATIONS } from '../services/messages';
import type { Conversation } from '../types/conversation';
import { colors } from '../theme';
import { MainTabs } from './MainTabs';
import type { RootStackParamList, RootStackScreenProps } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

const navigationTheme: Theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: colors.tealMid,
    background: colors.white,
    card: colors.white,
    border: colors.border,
  },
};

function SplashRoute({ navigation }: RootStackScreenProps<'Splash'>) {
  const goToWelcome = useCallback(
    () => navigation.replace('Welcome'),
    [navigation],
  );
  return <SplashScreen onFinish={goToWelcome} />;
}

function WelcomeRoute({ navigation }: RootStackScreenProps<'Welcome'>) {
  return <WelcomeScreen onContinue={() => navigation.navigate('Register')} />;
}

function RegisterRoute({ navigation }: RootStackScreenProps<'Register'>) {
  const { setPhone } = useUser();
  return (
    <RegisterScreen
      onBack={navigation.goBack}
      onSubmit={phone => {
        setPhone(phone);
        navigation.navigate('Otp', { phone });
      }}
    />
  );
}

function OtpRoute({ navigation, route }: RootStackScreenProps<'Otp'>) {
  return (
    <OtpScreen
      phone={route.params.phone}
      onBack={navigation.goBack}
      onEditNumber={navigation.goBack}
      onVerify={() => navigation.navigate('Name')}
      onResend={() => {}}
    />
  );
}

function NameRoute({ navigation }: RootStackScreenProps<'Name'>) {
  const { setName } = useUser();
  return (
    <NameScreen
      onSubmit={name => {
        setName(name);
        navigation.reset({ index: 0, routes: [{ name: 'Main' }] });
      }}
    />
  );
}

function findConversation(
  params: RootStackScreenProps<'Chat'>['route']['params'],
): Conversation | undefined {
  if ('conversationId' in params) {
    return MOCK_CONVERSATIONS.find(c => c.id === params.conversationId);
  }
  const worker = ALL_WORKERS.find(w => w.id === params.workerId);
  if (!worker) {
    return undefined;
  }
  return (
    MOCK_CONVERSATIONS.find(c => c.name === worker.name) ?? {
      id: `worker-${worker.id}`,
      name: worker.name,
      trade: worker.category,
      lastMessage: '',
      time: '',
      unread: 0,
      online: false,
      fromMe: false,
      photo: worker.photo,
    }
  );
}

function ChatRoute({ navigation, route }: RootStackScreenProps<'Chat'>) {
  const conversation = findConversation(route.params);
  if (!conversation) {
    return null;
  }
  return <ChatScreen conversation={conversation} onBack={navigation.goBack} />;
}

function PopularServicesRoute({
  navigation,
  route,
}: RootStackScreenProps<'PopularServices'>) {
  return (
    <PopularServicesScreen
      initialCategory={route.params?.category}
      onBack={navigation.goBack}
      onViewProfile={worker =>
        navigation.navigate('WorkerProfile', { workerId: worker.id })
      }
    />
  );
}

function WorkerProfileRoute({
  navigation,
  route,
}: RootStackScreenProps<'WorkerProfile'>) {
  const worker = ALL_WORKERS.find(w => w.id === route.params.workerId);
  if (!worker) {
    return null;
  }
  return (
    <WorkerProfileScreen
      worker={worker}
      onBack={navigation.goBack}
      onMessage={w => navigation.navigate('Chat', { workerId: w.id })}
    />
  );
}

function BookingsRoute({ navigation }: RootStackScreenProps<'Bookings'>) {
  return (
    <BookingsScreen
      onBack={navigation.goBack}
      onMessage={workerId => navigation.navigate('Chat', { workerId })}
      onViewWorker={workerId =>
        navigation.navigate('WorkerProfile', { workerId })
      }
    />
  );
}

function PersonalInfoRoute({
  navigation,
}: RootStackScreenProps<'PersonalInfo'>) {
  return <PersonalInfoScreen onBack={navigation.goBack} />;
}

function AddressesRoute({ navigation }: RootStackScreenProps<'Addresses'>) {
  return <AddressesScreen onBack={navigation.goBack} />;
}

function ReviewsRoute({ navigation }: RootStackScreenProps<'Reviews'>) {
  return (
    <ReviewsScreen
      onBack={navigation.goBack}
      onViewWorker={workerId =>
        navigation.navigate('WorkerProfile', { workerId })
      }
    />
  );
}

function SupportRoute({ navigation }: RootStackScreenProps<'Support'>) {
  return <SupportScreen onBack={navigation.goBack} />;
}

function SettingsRoute({ navigation }: RootStackScreenProps<'Settings'>) {
  return <SettingsScreen onBack={navigation.goBack} />;
}

export function RootNavigator() {
  return (
    <NavigationContainer theme={navigationTheme}>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.white },
        }}
      >
        <Stack.Screen
          name="Splash"
          component={SplashRoute}
          options={{ animation: 'none' }}
        />
        <Stack.Screen
          name="Welcome"
          component={WelcomeRoute}
          options={{ animation: 'fade' }}
        />
        <Stack.Screen name="Register" component={RegisterRoute} />
        <Stack.Screen name="Otp" component={OtpRoute} />
        <Stack.Screen name="Name" component={NameRoute} />
        <Stack.Screen
          name="Main"
          component={MainTabs}
          options={{ animation: 'fade' }}
        />
        <Stack.Screen name="Chat" component={ChatRoute} />
        <Stack.Screen name="PopularServices" component={PopularServicesRoute} />
        <Stack.Screen name="WorkerProfile" component={WorkerProfileRoute} />
        <Stack.Screen name="Bookings" component={BookingsRoute} />
        <Stack.Screen name="PersonalInfo" component={PersonalInfoRoute} />
        <Stack.Screen name="Addresses" component={AddressesRoute} />
        <Stack.Screen name="Reviews" component={ReviewsRoute} />
        <Stack.Screen name="Support" component={SupportRoute} />
        <Stack.Screen name="Settings" component={SettingsRoute} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
