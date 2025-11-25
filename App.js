import React, { useEffect } from 'react';
import {
  createNavigationContainerRef,
  NavigationContainer,
} from '@react-navigation/native';
import AuthStack from './src/stacks/AuthStack';
import AppStack from './src/stacks/AppStack';
import { StatusBar } from 'react-native';
import { ThemeProvider } from './src/components/Theme';
import { useMMKVStorage } from 'react-native-mmkv-storage';
import storage from './src/utils/hooks/MmkvHook';
import Toast from 'react-native-toast-message';
import BootSplash from 'react-native-bootsplash';
export const navigationRef = createNavigationContainerRef();
export default function App() {
  const [userData, setUserData] = useMMKVStorage('userData', storage);

  return (
    <ThemeProvider>
      <NavigationContainer
        ref={navigationRef}
        onReady={() => BootSplash.hide({ fade: true })}
      >
        <StatusBar
          barStyle="dark-content"
          backgroundColor="transparent"
          translucent={true}
        />
        {userData?.token ? <AppStack /> : <AuthStack />}
      </NavigationContainer>
      <Toast />
    </ThemeProvider>
  );
}
