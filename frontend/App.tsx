import './global.css';
import React from 'react';
import { View } from 'react-native';
import { Provider as PaperProvider, MD3LightTheme, ActivityIndicator, Text } from 'react-native-paper';
import { StatusBar } from 'expo-status-bar';

import { AuthProvider, useAuth } from './src/context/AuthContext';
import { LoginScreen } from './src/screens/LoginScreen';
import { MainTabs } from './src/screens/MainTabs';

const theme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#6750A4',
    secondary: '#2E7D32',
  },
};

/**
 * Decides whether the user sees the login/register screen or the private area.
 */
function AppContent() {
  const { isLoading, token } = useAuth();

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-slate-50">
        <ActivityIndicator />
        <Text className="mt-3">Cargando MoneyMATE...</Text>
      </View>
    );
  }

  return token ? <MainTabs /> : <LoginScreen />;
}

/**
 * Root component that injects the UI theme and authentication context.
 */
export default function App() {
  return (
    <PaperProvider theme={theme}>
      <AuthProvider>
        <StatusBar style="dark" />
        <AppContent />
      </AuthProvider>
    </PaperProvider>
  );
}
