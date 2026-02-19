import { create } from "zustand";
import type { User } from "@/lib/types";

export type UserStore = {
	user: User | null;
	setUser: (user: User) => void;
};

export const useUserStore = create<UserStore>((set) => ({
	user: null,
	setUser: (user) => set({ user }),
}));
