import { createContext, useContext, useMemo, useState } from 'react';
import type { ReactNode } from 'react';
import { MOCK_ADDRESSES } from '../services/account';
import type { Address, NotificationSettings } from '../types/account';
import {
  addDefaultableItem,
  removeDefaultableItem,
  setDefaultItem,
} from '../utils/account';

type AccountState = {
  email: string;
  setEmail: (email: string) => void;
  addresses: Address[];
  addAddress: (address: Address) => void;
  removeAddress: (id: string) => void;
  setDefaultAddress: (id: string) => void;
  notifications: NotificationSettings;
  setNotification: (key: keyof NotificationSettings, on: boolean) => void;
};

const DEFAULT_NOTIFICATIONS: NotificationSettings = {
  quotes: true,
  bookingUpdates: true,
  messages: true,
  offers: false,
};

const AccountContext = createContext<AccountState | null>(null);

export function AccountProvider({ children }: { children: ReactNode }) {
  const [email, setEmail] = useState('');
  const [addresses, setAddresses] = useState<Address[]>(MOCK_ADDRESSES);
  const [notifications, setNotifications] = useState(DEFAULT_NOTIFICATIONS);

  const value = useMemo<AccountState>(
    () => ({
      email,
      setEmail,
      addresses,
      addAddress: a => setAddresses(prev => addDefaultableItem(prev, a)),
      removeAddress: id =>
        setAddresses(prev => removeDefaultableItem(prev, id)),
      setDefaultAddress: id => setAddresses(prev => setDefaultItem(prev, id)),
      notifications,
      setNotification: (key, on) =>
        setNotifications(prev => ({ ...prev, [key]: on })),
    }),
    [email, addresses, notifications],
  );

  return (
    <AccountContext.Provider value={value}>{children}</AccountContext.Provider>
  );
}

export function useAccount(): AccountState {
  const account = useContext(AccountContext);
  if (!account) {
    throw new Error('useAccount must be used inside <AccountProvider>');
  }
  return account;
}
