'use client';
import { create } from 'zustand';

type User = { id: string; email: string; role: string; name: string } | null;
type AuthState = { token: string | null; user: User; setAuth: (p: { token: string; user: any }) => void };
export const useAuth = create<AuthState>((set) => ({
  token: null,
  user: null,
  setAuth: ({ token, user }) => set({ token, user }),
}));
