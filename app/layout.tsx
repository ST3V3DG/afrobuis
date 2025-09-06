import type React from "react"
import type { Metadata } from "next"
import "./globals.css"
import { TanstackProvider } from "@/components/providers/tanstack-provider"
import { ThemeProvider } from "@/components/providers/theme-provider"
import { Toaster } from "sonner"
import { ThemeSyncIndicator } from "@/components/theme-sync-indicator"

export const metadata: Metadata = {
  title: `${ process.env.NEXT_PUBLIC_APP_NAME}`,
  description: "A Twitter-inspired social media platform",
  generator: "v0.app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <Toaster className="first-letter:uppercase" position="top-center" />
          <TanstackProvider>{children}</TanstackProvider>
          <ThemeSyncIndicator />
        </ThemeProvider>
      </body>
    </html>
  )
}
