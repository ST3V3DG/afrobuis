import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { User } from "@/lib/types";

export type AuthStore = {
	user: User | null;
	token: string | null;
	setUser: (user: User | null) => void;
	setToken: (token: string | null) => void;
};

export const useAuthStore = create<AuthStore>()(
	persist(
		(set) => ({
			user: null,
			token: null,
			setUser: (user) => set({ user }),
			setToken: (token) => set({ token }),
		}),
		{
			name: "auth-store",
			storage: createJSONStorage(() => {
				if (typeof window === "undefined") {
					return {
						getItem: () => null,
						setItem: () => {},
						removeItem: () => {},
					};
				}
				return sessionStorage;
			}),
		},
	),
);
