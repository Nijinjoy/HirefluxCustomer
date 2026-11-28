import { useCallback, useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {
  HomeScreen,
  NameScreen,
  OtpScreen,
  RegisterScreen,
  SplashScreen,
  WelcomeScreen,
} from './screens';

type Screen = 'splash' | 'welcome' | 'register' | 'otp' | 'name' | 'home';

function App() {
  const [screen, setScreen] = useState<Screen>('splash');
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');

  const goToWelcome = useCallback(() => setScreen('welcome'), []);
  const goToRegister = useCallback(() => setScreen('register'), []);
  const goToName = useCallback(() => setScreen('name'), []);
  const handlePhoneSubmit = useCallback((value: string) => {
    setPhone(value);
    setScreen('otp');
  }, []);
  const handleResend = useCallback(() => {}, []);
  const handleNameSubmit = useCallback((value: string) => {
    setName(value);
    setScreen('home');
  }, []);

  return (
    <SafeAreaProvider>
      {screen === 'splash' && <SplashScreen onFinish={goToWelcome} />}
      {screen === 'welcome' && <WelcomeScreen onContinue={goToRegister} />}
      {screen === 'register' && (
        <RegisterScreen onBack={goToWelcome} onSubmit={handlePhoneSubmit} />
      )}
      {screen === 'otp' && (
        <OtpScreen
          phone={phone}
          onBack={goToRegister}
          onEditNumber={goToRegister}
          onVerify={goToName}
          onResend={handleResend}
        />
      )}
      {screen === 'name' && <NameScreen onSubmit={handleNameSubmit} />}
      {screen === 'home' && <HomeScreen name={name} />}
    </SafeAreaProvider>
  );
}

export default App;
