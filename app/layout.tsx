import type { Metadata } from 'next'
import './globals.css'
import { TanstackProvider } from '@/components/providers/tanstack-provider'
import { ThemeProvider } from "@/components/providers/theme-provider";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  title: 'AfroBuiss',
  description: '',
}

export default function RootLayout( {
  children,
}: Readonly<{
  children: React.ReactNode
}> ) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <Toaster className="first-letter:uppercase" position="top-center" />
          <TanstackProvider>{children}</TanstackProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
