'use client';
import { create } from 'zustand';

type AuthState = {
  token: string | null;
  setToken: (t: string | null) => void;
  logout: () => void;
  isAuthed: () => boolean;
};

export const useAuth = create<AuthState>((set, get) => ({
  token: null,
  setToken: (t) => {
    if (typeof window !== 'undefined') {
      if (t) localStorage.setItem('token', t);
      else localStorage.removeItem('token');
    }
    set({ token: t });
  },
  logout: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('token');
      set({ token: null });
      window.location.href = '/signin';
    }
  },
  isAuthed: () => !!(get().token || (typeof window !== 'undefined' && localStorage.getItem('token')))
}));
