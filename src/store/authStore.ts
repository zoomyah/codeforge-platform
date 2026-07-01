import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User } from '../data/types';
import { CURRENT_USER } from '../data/users';

interface AuthState {
  user: User | null;
  login: (email: string, _password: string) => User;
  register: (name: string, email: string, _password: string) => User;
  logout: () => void;
}

// Mock auth: any email/password succeeds (CV/portfolio demo).
export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      login: (email, _password) => {
        const user: User = {
          ...CURRENT_USER,
          name: email.split('@')[0] || 'You',
          email,
        };
        set({ user });
        return user;
      },
      register: (name, email, _password) => {
        const user: User = { ...CURRENT_USER, name, email };
        set({ user });
        return user;
      },
      logout: () => set({ user: null }),
    }),
    { name: 'codeforge-auth' },
  ),
);
