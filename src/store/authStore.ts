import { useSyncExternalStore } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export type UserRole = "admin" | "user";

type AuthState = {
  token: string | null;
  user: {
    _id: string;
    fullName: string;
    email: string;
    role: UserRole;
  } | null;
  setAuth: (token: string, user: AuthState["user"]) => void;
  logout: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: null,
      user: null,
      setAuth: (token, user) => set({ token, user }),
      logout: () => set({ token: null, user: null }),
    }),
    { name: "auth" },
  ),
);

export const useAuthHydrated = () =>
  useSyncExternalStore(
    (cb) => useAuthStore.persist.onFinishHydration(cb),
    () => useAuthStore.persist.hasHydrated(),
    () => false,
  );
