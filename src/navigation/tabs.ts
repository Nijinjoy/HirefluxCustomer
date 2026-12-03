import type { FloatingTab } from '../components';
import type { MainTabParamList } from './types';

export type TabName = keyof MainTabParamList;

export const MAIN_TABS: readonly FloatingTab<TabName>[] = [
  { key: 'Home', label: 'Home', icon: 'home' },
  { key: 'PostJob', label: 'Create job', icon: 'post' },
  { key: 'Messages', label: 'Messages', icon: 'messages' },
  { key: 'Profile', label: 'Profile', icon: 'profile' },
];
