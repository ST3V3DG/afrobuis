"use client"

import { useEffect, useState } from "react"
import { useTheme } from "next-themes"

export function useThemePersistence() {
  const { theme, setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Save theme preference to localStorage with additional metadata
  useEffect(() => {
    if (mounted && theme) {
      const themeData = {
        theme,
        timestamp: Date.now(),
        userAgent: navigator.userAgent,
      }
      localStorage.setItem("afrobuiss-theme-data", JSON.stringify(themeData))
    }
  }, [theme, mounted])

  // Load theme preference on mount
  useEffect(() => {
    if (mounted) {
      try {
        const savedThemeData = localStorage.getItem("afrobuiss-theme-data")
        if (savedThemeData) {
          const { theme: savedTheme } = JSON.parse(savedThemeData)
          if (savedTheme && savedTheme !== theme) {
            setTheme(savedTheme)
          }
        }
      } catch (error) {
        console.warn("Failed to load theme preference:", error)
      }
    }
  }, [mounted, setTheme, theme])

  return {
    theme,
    resolvedTheme,
    setTheme,
    mounted,
  }
}
