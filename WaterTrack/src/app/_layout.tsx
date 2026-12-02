import { Stack } from 'expo-router';
import { WaterProvider } from '../context/WaterContext';

export default function RootLayout() {
  return (
    <WaterProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
      </Stack>
    </WaterProvider>
  );
}
