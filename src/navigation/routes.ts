import type { FloatingTab } from '../components';

export type RouteName =
  | 'splash'
  | 'welcome'
  | 'register'
  | 'otp'
  | 'name'
  | 'dashboard';

export const INITIAL_ROUTE: RouteName = 'splash';

export type TabName = 'home' | 'explore' | 'bookings' | 'messages' | 'profile';

export const DASHBOARD_TABS: readonly FloatingTab<TabName>[] = [
  { key: 'home', label: 'Home', icon: 'home' },
  { key: 'explore', label: 'Explore', icon: 'explore' },
  { key: 'bookings', label: 'Bookings', icon: 'bookings' },
  { key: 'messages', label: 'Messages', icon: 'messages' },
  { key: 'profile', label: 'Profile', icon: 'profile' },
];

export const INITIAL_TAB: TabName = 'home';
