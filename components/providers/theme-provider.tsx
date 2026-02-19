"use client";

import type { ThemeProviderProps } from "next-themes";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import { useThemeSync } from "@/hooks/use-theme-sync";

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
	useThemeSync();

	return <NextThemesProvider {...props}>{children}</NextThemesProvider>;
}
