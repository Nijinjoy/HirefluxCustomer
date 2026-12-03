import { SafeAreaProvider } from 'react-native-safe-area-context';
import { RootNavigator } from './navigation';
import { AccountProvider, UserProvider } from './providers';

function App() {
  return (
    <SafeAreaProvider>
      <UserProvider>
        <AccountProvider>
          <RootNavigator />
        </AccountProvider>
      </UserProvider>
    </SafeAreaProvider>
  );
}

export default App;
