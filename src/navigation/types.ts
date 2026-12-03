import type { NavigatorScreenParams } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';

export type MainTabParamList = {
  Home: undefined;
  PostJob: undefined;
  Messages: undefined;
  Profile: undefined;
};

export type RootStackParamList = {
  Splash: undefined;
  Welcome: undefined;
  Register: undefined;
  Otp: { phone: string };
  Name: undefined;
  Main: NavigatorScreenParams<MainTabParamList> | undefined;
  Chat: { conversationId: string } | { workerId: string };
  WorkerProfile: { workerId: string };
  PopularServices: { category?: string } | undefined;
  Bookings: undefined;
  PersonalInfo: undefined;
  Addresses: undefined;
  Reviews: undefined;
  Support: undefined;
  Settings: undefined;
};

export type RootStackScreenProps<T extends keyof RootStackParamList> =
  NativeStackScreenProps<RootStackParamList, T>;

declare global {
  namespace ReactNavigation {
    interface RootParamList extends RootStackParamList {}
  }
}
