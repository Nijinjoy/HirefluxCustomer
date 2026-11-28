import { useCallback, useState } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {
  HomeScreen,
  OtpScreen,
  RegisterScreen,
  SplashScreen,
  WelcomeScreen,
} from './screens';

type Screen = 'splash' | 'welcome' | 'register' | 'otp' | 'home';

function App() {
  const [screen, setScreen] = useState<Screen>('splash');
  const [phone, setPhone] = useState('');

  const goToWelcome = useCallback(() => setScreen('welcome'), []);
  const goToRegister = useCallback(() => setScreen('register'), []);
  const goToHome = useCallback(() => setScreen('home'), []);
  const handlePhoneSubmit = useCallback((value: string) => {
    setPhone(value);
    setScreen('otp');
  }, []);
  const handleResend = useCallback(() => {}, []);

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
          onVerify={goToHome}
          onResend={handleResend}
        />
      )}
      {screen === 'home' && <HomeScreen />}
    </SafeAreaProvider>
  );
}

export default App;
