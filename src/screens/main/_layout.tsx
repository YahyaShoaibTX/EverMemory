import React from 'react';
import {Stack} from 'expo-router';

export default function Main() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: {backgroundColor: '#FFFFFF'},
        gestureEnabled: false,
      }}>
      <Stack.Screen name="SearchScreen" />
    </Stack>
  );
}
