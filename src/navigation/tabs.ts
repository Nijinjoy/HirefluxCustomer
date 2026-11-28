import type { FloatingTab } from '../components';
import type { MainTabParamList } from './types';

export type TabName = keyof MainTabParamList;

export const MAIN_TABS: readonly FloatingTab<TabName>[] = [
  { key: 'Home', label: 'Home', icon: 'home' },
  { key: 'Explore', label: 'Explore', icon: 'explore' },
  { key: 'Bookings', label: 'Bookings', icon: 'bookings' },
  { key: 'Messages', label: 'Messages', icon: 'messages' },
  { key: 'Profile', label: 'Profile', icon: 'profile' },
];
