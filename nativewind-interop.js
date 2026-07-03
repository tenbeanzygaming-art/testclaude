// expo-linear-gradient is a third-party native view, so NativeWind doesn't
// know how to translate its `className` prop out of the box. Registering it
// here makes `className` work on <LinearGradient> the same way it does on
// core React Native components.
import { cssInterop } from 'nativewind';
import { LinearGradient } from 'expo-linear-gradient';

cssInterop(LinearGradient, { className: 'style' });
