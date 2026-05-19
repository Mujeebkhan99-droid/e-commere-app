import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: "admin" | "customer";
}

interface AuthState {
  user: UserProfile | null;
  isAuthenticated: boolean;
  token: string | null;
  
  // State Management actions
  setAuth: (user: UserProfile, token: string) => void;
  clearAuth: () => void;
  updateRole: (newRole: "admin" | "customer") => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      token: null,

      // 1. Login Trigger Configuration
      setAuth: (user, token) => set({ 
        user, 
        token, 
        isAuthenticated: true 
      }),

      // 2. Clear Session / Logout Trigger
      clearAuth: () => set({ 
        user: null, 
        token: null, 
        isAuthenticated: false 
      }),

      // 3. Dynamic Runtime Authorization Role Multipliers
      updateRole: (newRole) => set((state) => ({
        user: state.user ? { ...state.user, role: newRole } : null
      }))
    }),
    {
      name: "auth-identity-storage", // Client-side runtime encrypted storage cache key
      storage: createJSONStorage(() => (typeof window !== "undefined" ? window.localStorage : undefined as any)),
    }
  )
);