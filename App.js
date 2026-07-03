import './global.css';
import './nativewind-interop';

import { SafeAreaProvider } from 'react-native-safe-area-context';
import CountdownScreen from './components/CountdownScreen';

export default function App() {
  return (
    <SafeAreaProvider>
      <CountdownScreen />
    </SafeAreaProvider>
  );
}
