import {Redirect} from 'expo-router';
import {Storage} from '@/services/storage';
import {useAuthStore} from '@/store';

export default function Index() {
  const {userData, userRole, isLoggedIn} = useAuthStore();
  const isOnboarding = Storage.getItem('isOnboarding');

  return isOnboarding ? (
    isLoggedIn ? (
      <Redirect href="/(tabs)/Home" />
    ) : (
      <Redirect href="/auth/Login" />
    )
  ) : (
    <Redirect href="/auth/OnBoarding" />
  );
}
