import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { CartProvider } from '@/contexts/CartContext';
import { ProfileProvider } from '@/contexts/ProfileContext';
import { RestaurantProvider } from '@/contexts/RestaurantContext';
import '@/FirebaseConfig';
import { useColorScheme } from '@/hooks/use-color-scheme';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ProfileProvider>
      <CartProvider>
        <RestaurantProvider>
          <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
          <Stack>
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
            <Stack.Screen name="create-account" options={{ title: 'Create Account' }} />
            <Stack.Screen name="login" options={{ title: 'Login' }} />
          </Stack>
            <StatusBar style="auto" />
          </ThemeProvider>
        </RestaurantProvider>
      </CartProvider>
    </ProfileProvider>
  );
}
