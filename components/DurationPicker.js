import { Picker } from '@react-native-picker/picker';
import { Platform, Text, View } from 'react-native';
import { DURATIONS_MIN } from '../constants/theme';

export default function DurationPicker({ minutes, onChange, disabled }) {
  return (
    <View
      className="w-full overflow-hidden rounded-3xl bg-white/90 px-4"
      style={{ opacity: disabled ? 0.5 : 1 }}
      pointerEvents={disabled ? 'none' : 'auto'}
    >
      <Text className="pt-3 text-center text-xs font-bold uppercase tracking-widest text-orange-600">
        Set duration
      </Text>
      <Picker
        selectedValue={minutes}
        onValueChange={onChange}
        enabled={!disabled}
        style={{ width: '100%', color: '#7c2d12' }}
        itemStyle={{ fontSize: 22, fontWeight: '700', color: '#7c2d12', height: Platform.OS === 'ios' ? 140 : undefined }}
      >
        {DURATIONS_MIN.map((min) => (
          <Picker.Item key={min} label={`${min} min`} value={min} />
        ))}
      </Picker>
    </View>
  );
}
