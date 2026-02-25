import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native-safe-area-context';

import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';

import { colors } from './theme/colors';

export default function App() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: colors.background }}>
      <StatusBar style="light" backgroundColor={colors.background} />
      <LandingPage />
      {/* <LoginPage /> */}
    </SafeAreaView>
  );
}
