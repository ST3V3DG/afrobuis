"use client"

import { Wifi, WifiOff } from "lucide-react"
import { useEffect, useState } from "react"
import { Badge } from "@/components/ui/badge"

type SyncStatus = {
  lastSync: Date | null
  isOnline: boolean
  syncCount: number
}

export function ThemeSyncIndicator() {
  const [syncStatus, setSyncStatus] = useState<SyncStatus>({
    lastSync: null,
    isOnline: true,
    syncCount: 0,
  })

  useEffect(() => {
    const handleOnline = () => setSyncStatus((prev) => ({ ...prev, isOnline: true }))
    const handleOffline = () => setSyncStatus((prev) => ({ ...prev, isOnline: false }))

    const handleThemeSync = (_e: CustomEvent) => {
      setSyncStatus((prev) => ({
        ...prev,
        lastSync: new Date(),
        syncCount: prev.syncCount + 1,
      }))
    }

    window.addEventListener("online", handleOnline)
    window.addEventListener("offline", handleOffline)
    window.addEventListener("theme-sync", handleThemeSync as EventListener)

    return () => {
      window.removeEventListener("online", handleOnline)
      window.removeEventListener("offline", handleOffline)
      window.removeEventListener("theme-sync", handleThemeSync as EventListener)
    }
  }, [])

  const formatLastSync = (date: Date | null) => {
    if (!date) return "Never"
    const now = new Date()
    const diff = now.getTime() - date.getTime()

    if (diff < 1000) return "Just now"
    if (diff < 60000) return `${Math.floor(diff / 1000)}s ago`
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`
    return `${Math.floor(diff / 3600000)}h ago`
  }

  return (
    <div className="fixed hidden lg:block bottom-4 right-4 z-50">
      <Badge variant="secondary" className="flex items-center space-x-2 bg-card border shadow-lg rounded-xs">
        {syncStatus.isOnline ? (
          <Wifi className="size-3 text-primary" />
        ) : (
          <WifiOff className="size-3 text-destructive" />
        )}
        <span className="text-xs">Sync: {formatLastSync(syncStatus.lastSync)}</span>
      </Badge>
    </div>
  )
}
