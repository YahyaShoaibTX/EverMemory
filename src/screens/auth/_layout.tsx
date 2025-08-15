import React from 'react';
import {Stack} from 'expo-router';

export default function Auth() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: {backgroundColor: '#FFFFFF'},
        gestureEnabled: false,
      }}
      initialRouteName="OnBoarding">
      <Stack.Screen name="OnBoarding" />
      <Stack.Screen name="Login" />
      <Stack.Screen name="Signup" />
      <Stack.Screen name="ForgetPassword" />
      <Stack.Screen name="VerifyOTP" />
      <Stack.Screen name="ChangePassword" />
      <Stack.Screen name="CreateProfile" />
    </Stack>
  );
}
