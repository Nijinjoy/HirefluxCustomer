import { useCallback, useState } from 'react';
import {
  NameScreen,
  OtpScreen,
  RegisterScreen,
  SplashScreen,
  WelcomeScreen,
} from '../screens';
import { DashboardTabs } from './DashboardTabs';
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
    setRoute('dashboard');
  }, []);

  switch (route) {
    case 'splash':
      return <SplashScreen onFinish={goToWelcome} />;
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
    case 'dashboard':
      return <DashboardTabs name={name} />;
  }
}
