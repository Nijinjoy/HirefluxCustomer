import { useCallback, useState } from 'react';
import {
  HomeScreen,
  NameScreen,
  OtpScreen,
  RegisterScreen,
  SplashScreen,
  WelcomeScreen,
} from '../screens';
import { INITIAL_ROUTE, type RouteName } from './routes';

export function RootNavigator() {
  const [route, setRoute] = useState<RouteName>(INITIAL_ROUTE);
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');

  const goToWelcome = useCallback(() => setRoute('welcome'), []);
  const goToRegister = useCallback(() => setRoute('register'), []);
  const goToName = useCallback(() => setRoute('name'), []);
  const handlePhoneSubmit = useCallback((value: string) => {
    setPhone(value);
    setRoute('otp');
  }, []);
  const handleResend = useCallback(() => {}, []);
  const handleNameSubmit = useCallback((value: string) => {
    setName(value);
    setRoute('home');
  }, []);

  switch (route) {
    case 'splash':
      // No onFinish: the app stays on the splash screen.
      // Pass onFinish={goToWelcome} to continue to Welcome again.
      return <SplashScreen />;
    case 'welcome':
      return <WelcomeScreen onContinue={goToRegister} />;
    case 'register':
      return (
        <RegisterScreen onBack={goToWelcome} onSubmit={handlePhoneSubmit} />
      );
    case 'otp':
      return (
        <OtpScreen
          phone={phone}
          onBack={goToRegister}
          onEditNumber={goToRegister}
          onVerify={goToName}
          onResend={handleResend}
        />
      );
    case 'name':
      return <NameScreen onSubmit={handleNameSubmit} />;
    case 'home':
      return <HomeScreen name={name} />;
  }
}
