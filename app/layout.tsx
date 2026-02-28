import type { Metadata } from "next";
import type React from "react";
import "./globals.css";
import Script from "next/script";
import { Toaster } from "sonner";
import { NotificationListener } from "@/components/notification-listener";
import { TanstackProvider } from "@/components/providers/tanstack-provider";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { ThemeSyncIndicator } from "@/components/theme-sync-indicator";
import { AuthProvider } from "@/providers/auth-provider";

export const metadata: Metadata = {
	title: `${process.env.NEXT_PUBLIC_APP_NAME}`,
	description: "Social media platform to find jobs in Russia",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en" suppressHydrationWarning>
		<head>
		{process.env.NODE_ENV !== "production" && <Script
          src="//unpkg.com/react-scan/dist/auto.global.js"
          crossOrigin="anonymous"
          strategy="beforeInteractive"
        />}
      </head>
			<body>
				<ThemeProvider
					attribute="class"
					defaultTheme="system"
					enableSystem
					disableTransitionOnChange
				>
					<Toaster
						className="first-letter:uppercase"
						position="top-center"
					/>
					<TanstackProvider>
						<AuthProvider>
							{children}
							<NotificationListener />
						</AuthProvider>
					</TanstackProvider>
					<ThemeSyncIndicator />
				</ThemeProvider>
			</body>
		</html>
	);
}
