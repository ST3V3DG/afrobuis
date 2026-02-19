"use client";

import { createContext } from "react";
import type { LoginFormData, User } from "@/lib/types";

type AuthContextType = {
	user: User | null;
	login: (data: LoginFormData) => Promise<void>;
	logout: () => Promise<void>;
	isLoading: boolean;
};

export const AuthContext = createContext<AuthContextType | null>(null);
