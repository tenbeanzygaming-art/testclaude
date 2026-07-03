import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import { Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ControlButton from './ControlButton';
import DurationPicker from './DurationPicker';
import TimerRing from './TimerRing';
import { useCountdown } from '../hooks/useCountdown';

export default function CountdownScreen() {
  const {
    status,
    displaySeconds,
    ringProgress,
    selectedMinutes,
    setSelectedMinutes,
    start,
    pause,
    reset,
  } = useCountdown(5);

  const isRunning = status === 'running';
  const isIdle = status === 'idle';

  return (
    <LinearGradient colors={['#fb923c', '#facc15']} className="flex-1">
      <StatusBar style="light" />
      <SafeAreaView className="flex-1 px-6">
        <View className="items-center pt-4">
          <Text className="text-4xl font-extrabold text-orange-950">Blaze Timer</Text>
          <Text className="mt-1 text-base font-medium text-orange-900/80">
            Stay sharp, keep the heat on
          </Text>
        </View>

        <View className="flex-1 items-center justify-center">
          <View className="items-center justify-center rounded-full bg-white/60 p-4 shadow-xl">
            <TimerRing seconds={displaySeconds} ringProgress={ringProgress} status={status} />
          </View>
        </View>

        <View className="mb-4">
          <DurationPicker
            minutes={selectedMinutes}
            onChange={setSelectedMinutes}
            disabled={!isIdle}
          />
        </View>

        <View className="mb-8 flex-row gap-4">
          {isRunning ? (
            <ControlButton
              label="Pause"
              onPress={pause}
              colors={['#fde047', '#f59e0b']}
              textClassName="text-orange-950"
            />
          ) : (
            <ControlButton
              label={status === 'paused' ? 'Resume' : 'Start'}
              onPress={start}
              colors={['#f97316', '#dc2626']}
              textClassName="text-white"
            />
          )}
          <ControlButton
            label="Reset"
            onPress={reset}
            variant="outline"
            textClassName="text-white"
            disabled={isIdle}
          />
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}
