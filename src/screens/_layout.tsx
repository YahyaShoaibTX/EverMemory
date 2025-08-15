import {ActivityIndicator} from 'react-native';
import {Stack} from 'expo-router';
import FlashMessage from 'react-native-flash-message';
import {KeyboardProvider} from 'react-native-keyboard-controller';
import {useFonts} from '@/hooks/useFonts';
import {hp} from '@/services/responsive';

export default function Layout() {
  const fontsLoaded = useFonts();

  if (!fontsLoaded) {
    return <ActivityIndicator size="large" color="#0000ff" />;
  }

  return (
    <KeyboardProvider>
      <Stack screenOptions={{headerShown: false}}>
        <Stack.Screen name="auth" />
      </Stack>
      <FlashMessage position="top" statusBarHeight={hp(3)} />
    </KeyboardProvider>
  );
}
