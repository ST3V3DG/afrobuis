"use client"

import { useEffect } from "react"
import { useTheme } from "next-themes"
import { ThemeSyncManager } from "@/lib/theme-sync"

export function useThemeSync() {
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    const syncManager = ThemeSyncManager.getInstance()

    // Listen for theme changes from other tabs
    const handleThemeSync = (newTheme: string) => {
      if (newTheme !== theme) {
        setTheme(newTheme)
      }
    }

    syncManager.onThemeChange(handleThemeSync)

    return () => {
      syncManager.cleanup()
    }
  }, [theme, setTheme])

  // Broadcast theme changes to other tabs
  useEffect(() => {
    if (theme) {
      const syncManager = ThemeSyncManager.getInstance()
      syncManager.broadcastThemeChange(theme, "theme-provider")
    }
  }, [theme])
}
