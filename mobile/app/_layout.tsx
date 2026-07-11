import { useEffect } from 'react';
import { Stack, useRouter, useSegments } from 'expo-router';
import { useAuthStore } from '../store/authStore';
import { View, ActivityIndicator } from 'react-native';
import '../global.css';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function RootLayout() {
  const { user, isLoading, initializeAuth } = useAuthStore();
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    initializeAuth();
  }, [initializeAuth]);

  useEffect(() => {
    if (isLoading) return;

    const inAuthGroup = segments[0] === '(main)';

    if (!user && inAuthGroup) {
      // Redirect to login if not authenticated but trying to access protected routes
      router.replace('/login');
    } else if (user && !inAuthGroup) {
      // Redirect to main app if authenticated but on login/public routes
      router.replace('/(main)');
    }
  }, [user, isLoading, segments]);

  if (isLoading) {
    return (
      <View className="flex-1 justify-center items-center bg-white">
        <ActivityIndicator size="large" color="#2563EB" />
      </View>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-[#F9FAFB]">
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="login" />
        <Stack.Screen name="(main)" />
      </Stack>
    </SafeAreaView>
  );
}
