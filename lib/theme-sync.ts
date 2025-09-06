"use client"

type ThemeChangeCallback = (theme: string) => void

export class ThemeSyncManager {
  private static instance: ThemeSyncManager
  private callbacks: ThemeChangeCallback[] = []
  private tabId: string
  private cleanupInterval: NodeJS.Timeout | null = null

  private constructor() {
    this.tabId = `tab_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    this.setupStorageListener()
    this.setupCleanup()
  }

  static getInstance(): ThemeSyncManager {
    if (!ThemeSyncManager.instance) {
      ThemeSyncManager.instance = new ThemeSyncManager()
    }
    return ThemeSyncManager.instance
  }

  private setupStorageListener() {
    if (typeof window === "undefined") return

    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "theme-sync" && e.newValue) {
        try {
          const syncData = JSON.parse(e.newValue)

          // Don't sync if it's from the same tab
          if (syncData.tabId === this.tabId) return

          // Only apply recent changes (within 2 seconds)
          const now = Date.now()
          if (now - syncData.timestamp > 2000) return

          this.callbacks.forEach((callback) => callback(syncData.theme))
        } catch (error) {
          console.error("Error parsing theme sync data:", error)
        }
      }
    }

    window.addEventListener("storage", handleStorageChange)
  }

  private setupCleanup() {
    // Clean up old sync data every 5 seconds
    this.cleanupInterval = setInterval(() => {
      if (typeof window === "undefined") return

      try {
        const syncData = localStorage.getItem("theme-sync")
        if (syncData) {
          const parsed = JSON.parse(syncData)
          const now = Date.now()

          // Remove sync data older than 5 seconds
          if (now - parsed.timestamp > 5000) {
            localStorage.removeItem("theme-sync")
          }
        }
      } catch (error) {
        // Ignore cleanup errors
      }
    }, 5000)
  }

  broadcastThemeChange(theme: string, source: string) {
    if (typeof window === "undefined") return

    try {
      const syncData = {
        theme,
        source,
        tabId: this.tabId,
        timestamp: Date.now(),
      }

      localStorage.setItem("theme-sync", JSON.stringify(syncData))

      // Also dispatch a custom event for same-tab components
      window.dispatchEvent(
        new CustomEvent("theme-sync", {
          detail: syncData,
        }),
      )
    } catch (error) {
      console.error("Error broadcasting theme change:", error)
    }
  }

  onThemeChange(callback: ThemeChangeCallback) {
    this.callbacks.push(callback)
  }

  cleanup() {
    if (this.cleanupInterval) {
      clearInterval(this.cleanupInterval)
      this.cleanupInterval = null
    }
    this.callbacks = []
  }
}
