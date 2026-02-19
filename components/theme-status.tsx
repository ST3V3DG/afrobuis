"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { getStoredThemeData } from "@/lib/theme-utils";

export function ThemeStatus() {
	const { theme, resolvedTheme } = useTheme();
	const [mounted, setMounted] = useState(false);
	const [themeData, setThemeData] = useState<any>(null);

	useEffect(() => {
		setMounted(true);
		setThemeData(getStoredThemeData());
	}, []);

	if (!mounted) return null;

	return (
		<div className="fixed bottom-4 right-4 z-50 space-y-2">
			<Badge
				variant="outline"
				className="bg-background/80 backdrop-blur-sm"
			>
				Thème: {theme} ({resolvedTheme})
			</Badge>
			{themeData && (
				<Badge
					variant="secondary"
					className="bg-background/80 backdrop-blur-sm text-xs"
				>
					Sauvegardé:{" "}
					{new Date(themeData.timestamp).toLocaleTimeString()}
				</Badge>
			)}
		</div>
	);
}
