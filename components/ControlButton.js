import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, Text, View } from 'react-native';

export default function ControlButton({ label, onPress, colors, textClassName, disabled, variant = 'filled' }) {
  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onPress();
  };

  return (
    <Pressable
      onPress={handlePress}
      disabled={disabled}
      style={({ pressed }) => ({
        flex: 1,
        opacity: disabled ? 0.4 : pressed ? 0.85 : 1,
        transform: [{ scale: pressed ? 0.96 : 1 }],
      })}
    >
      {variant === 'filled' ? (
        <LinearGradient
          colors={colors}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          className="items-center justify-center rounded-full shadow-lg"
          style={{ minHeight: 72 }}
        >
          <Text className={`text-lg font-extrabold uppercase tracking-wide ${textClassName}`}>{label}</Text>
        </LinearGradient>
      ) : (
        <View
          className="items-center justify-center rounded-full border-4 border-white/80"
          style={{ minHeight: 72 }}
        >
          <Text className={`text-lg font-extrabold uppercase tracking-wide ${textClassName}`}>{label}</Text>
        </View>
      )}
    </Pressable>
  );
}
