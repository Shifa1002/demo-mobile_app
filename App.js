// App.js
import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import LoginScreen from './src/auth/login/login';
import OTPScreen from './src/auth/otp/otp';
//import VerifyUserScreen from './src/auth/verifyuser/verifyuser';
import DashboardScreen from './src/dashboard/dashboard';

const Stack = createStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{ headerShown: false }}
      >
        {/* Login */}
        <Stack.Screen name="Login" component={LoginScreen} />

        {/* OTP Verification */}
        <Stack.Screen name="OTP" component={OTPScreen} />

        {/* ABHA User Selection
        <Stack.Screen
          name="VerifyUser"
          component={VerifyUserScreen}
        /> */}

        {/* Dashboard */}
        <Stack.Screen name="Dashboard" component={DashboardScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
