import {Tabs} from 'expo-router';
import {CustomTabBar} from '@/components';

export default function TabLayout() {
  return (
    <Tabs
      tabBar={props => <CustomTabBar {...props} />}
      screenOptions={{headerShown: false}}>
      <Tabs.Screen name="Home" options={{title: 'Home'}} />
      <Tabs.Screen name="Map" options={{title: 'Map'}} />
      <Tabs.Screen name="Create" options={{title: 'Create'}} />
      <Tabs.Screen name="Chat" options={{title: 'Chat'}} />
      <Tabs.Screen name="Profile" options={{title: 'Profile'}} />
    </Tabs>
  );
}
