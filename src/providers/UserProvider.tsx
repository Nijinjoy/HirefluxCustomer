import { createContext, useContext, useMemo, useState } from 'react';
import type { ReactNode } from 'react';

type UserState = {
  phone: string;
  name: string;
  setPhone: (phone: string) => void;
  setName: (name: string) => void;
};

const UserContext = createContext<UserState | null>(null);

export function UserProvider({ children }: { children: ReactNode }) {
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');

  const value = useMemo(
    () => ({ phone, name, setPhone, setName }),
    [phone, name],
  );

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
}

export function useUser(): UserState {
  const user = useContext(UserContext);
  if (!user) {
    throw new Error('useUser must be used inside <UserProvider>');
  }
  return user;
}
