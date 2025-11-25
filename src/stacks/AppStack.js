import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import Home from '../screens/app/Home';
import ChatScreen from '../screens/app/ChatScreen';
import ProfileScreen from '../screens/app/ProfileScreen';
import AddUser from '../screens/app/AddUser';
import Setting from '../screens/app/Setting';
import AccountSetting from '../screens/app/AccountSetting';

const Stack = createStackNavigator();

export default function AppStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        gestureEnabled: false,
        // gestureDirection: 'horizontal',
        headerShown: false,
      }}
      initialRouteName="Home"
    >
      <Stack.Screen name="Home" component={Home} />
      <Stack.Screen name="ChatScreen" component={ChatScreen} />
      <Stack.Screen name="ProfileScreen" component={ProfileScreen} />
      <Stack.Screen name="Setting" component={Setting} />
      <Stack.Screen name="AccountSetting" component={AccountSetting} />
      <Stack.Screen name="AddUser" component={AddUser} />
    </Stack.Navigator>
  );
}
