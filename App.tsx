import { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { View, ActivityIndicator } from 'react-native';
import { useAuthStore } from './src/stores/auth-store';
import LoginScreen from './src/screens/login-screen';

export default function App() {
  const { isLoading, isAuthenticated, loadStoredTokens } = useAuthStore();

  useEffect(() => {
    loadStoredTokens();
  }, []);

  if (isLoading) {
    return (
      <View className="flex-1 bg-black items-center justify-center">
        <ActivityIndicator color="#1DB954" size="large" />
        <StatusBar style="light" />
      </View>
    );
  }

  if (!isAuthenticated) {
    return (
      <>
        <LoginScreen />
        <StatusBar style="light" />
      </>
    );
  }

  // TODO: 메인 화면 (BPM 선택 + 러닝 세션)
  return (
    <View className="flex-1 bg-black items-center justify-center">
      <StatusBar style="light" />
    </View>
  );
}
