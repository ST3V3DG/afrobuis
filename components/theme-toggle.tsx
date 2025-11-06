"use client"
import { Moon, Sun, Monitor, Check } from "lucide-react"
import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { ThemeSyncManager } from "@/lib/theme-sync"
import { cn } from "@/lib/utils"

export function ThemeToggle( {className}: {className?: string} ) {
  const { theme, setTheme } = useTheme()

  const handleThemeChange = (newTheme: string) => {
    setTheme(newTheme)

    // Broadcast theme change to other tabs
    const syncManager = ThemeSyncManager.getInstance()
    syncManager.broadcastThemeChange(newTheme, "theme-toggle")
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild className={cn(className)}>
        <Button variant="ghost" size="sm" className="size-8 px-0 rounded-xs cursor-pointer">
          <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
          <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
          <span className="sr-only">Toggle theme</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-40 rounded-xs">
        <DropdownMenuItem onClick={() => handleThemeChange("light")} className="flex items-center justify-between cursor-pointer rounded-xs">
          <div className="flex items-center">
            <Sun className="mr-2 size-4" />
            <span>Light</span>
          </div>
          {theme === "light" && <Check className="size-4 text-primary" />}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleThemeChange("dark")} className="flex items-center justify-between cursor-pointer rounded-xs">
          <div className="flex items-center">
            <Moon className="mr-2 size-4" />
            <span>Dark</span>
          </div>
          {theme === "dark" && <Check className="size-4 text-primary" />}
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => handleThemeChange("system")} className="flex items-center justify-between cursor-pointer rounded-xs">
          <div className="flex items-center">
            <Monitor className="mr-2 size-4" />
            <span>System</span>
          </div>
          {theme === "system" && <Check className="size-4 text-primary" />}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
