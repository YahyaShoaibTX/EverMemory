import {create} from 'zustand';
import {persist} from 'zustand/middleware';
import {Storage} from '@/services/storage';
import {UserType} from '@/types/user';

interface AuthState {
  isLoggedIn: boolean;
  userRole?: 'trainer' | 'mother';
  token?: string;
  userData?: UserType;
  refreshToken?: string;
  setToken: (token: string) => void;
  setRefreshToken: (refreshToken: string) => void;
  setUserData: (user: UserType) => void;
  updateUserData: (partialUser: Partial<UserType>) => void;
  setUserRole: (role: 'trainer' | 'mother') => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      isLoggedIn: false,
      userRole: 'trainer',
      token: '',
      refreshToken: '',
      userData: undefined,

      setToken: (token: string) => set({token}),
      setRefreshToken: (refreshToken: string) => set({refreshToken}),
      setUserData: user => set({userData: user, isLoggedIn: true}),

      updateUserData: partialUser => {
        const current = get().userData || {};
        set({
          userData: {
            ...current,
            ...partialUser,
          },
        });
      },

      setUserRole: (role: 'trainer' | 'mother') => set({userRole: role}),
      logout: () =>
        set({
          isLoggedIn: false,
          userRole: 'trainer',
          token: '',
          userData: undefined,
          refreshToken: '',
        }),
    }),
    {
      name: 'auth-storage',
      storage: Storage,
    },
  ),
);
