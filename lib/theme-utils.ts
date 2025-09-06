export const THEME_STORAGE_KEY = "afrobuiss-theme"
export const THEME_DATA_STORAGE_KEY = "afrobuiss-theme-data"

export type ThemeOption = "light" | "dark" | "system"

export interface ThemeData {
  theme: ThemeOption
  timestamp: number
  userAgent?: string
}

export function getStoredTheme(): ThemeOption | null {
  if (typeof window === "undefined") return null

  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY)
    return (stored as ThemeOption) || null
  } catch {
    return null
  }
}

export function setStoredTheme(theme: ThemeOption): void {
  if (typeof window === "undefined") return

  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme)

    const themeData: ThemeData = {
      theme,
      timestamp: Date.now(),
      userAgent: navigator.userAgent,
    }
    localStorage.setItem(THEME_DATA_STORAGE_KEY, JSON.stringify(themeData))
  } catch (error) {
    console.warn("Failed to save theme preference:", error)
  }
}

export function getStoredThemeData(): ThemeData | null {
  if (typeof window === "undefined") return null

  try {
    const stored = localStorage.getItem(THEME_DATA_STORAGE_KEY)
    return stored ? JSON.parse(stored) : null
  } catch {
    return null
  }
}

export function clearStoredTheme(): void {
  if (typeof window === "undefined") return

  try {
    localStorage.removeItem(THEME_STORAGE_KEY)
    localStorage.removeItem(THEME_DATA_STORAGE_KEY)
  } catch (error) {
    console.warn("Failed to clear theme preference:", error)
  }
}
