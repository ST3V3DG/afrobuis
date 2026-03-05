"use client";

import { createContext } from "react";
import type { User } from "@/lib/types";

type AuthContextType = {
	user: User | null;
	isLoading: boolean;
};

export const AuthContext = createContext<AuthContextType | null>(null);
