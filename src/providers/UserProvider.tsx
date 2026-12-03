import { createContext, useContext, useMemo, useState } from 'react';
import type { ReactNode } from 'react';

type UserState = {
  phone: string;
  name: string;
  /** Local URI of the profile photo, or null to show initials. */
  photoUri: string | null;
  setPhone: (phone: string) => void;
  setName: (name: string) => void;
  setPhotoUri: (uri: string | null) => void;
};

const UserContext = createContext<UserState | null>(null);

export function UserProvider({ children }: { children: ReactNode }) {
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [photoUri, setPhotoUri] = useState<string | null>(null);

  const value = useMemo(
    () => ({ phone, name, photoUri, setPhone, setName, setPhotoUri }),
    [phone, name, photoUri],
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
