import { Sidebar } from "@/components/sidebar"
import { NotificationsList } from "@/components/notifications-list"
import { MobileNav } from "@/components/mobile-nav"
import { Bell } from "lucide-react"

export default function NotificationsPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="flex max-w-7xl mx-auto">
        {/* Sidebar - Hidden on mobile */}
        <div className="hidden lg:block w-64 shrink-0">
          <Sidebar />
        </div>

        {/* Main Content */}
        <div className="flex-1 border-x border-border">
          {/* Header */}
          <div className="sticky top-0 bg-background/80 backdrop-blur-md border-b border-border p-4">
            <div className="flex items-center space-x-3">
              <Bell className="h-6 w-6 text-primary" />
              <h1 className="text-xl font-bold text-foreground">Notifications</h1>
            </div>
          </div>

          {/* Notifications */}
          <NotificationsList />
        </div>

        {/* Right Panel - Hidden on mobile and tablet */}
        <div className="hidden xl:block w-80 p-4">
          <div className="space-y-4">{/* Notification settings or filters could go here */}</div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="lg:hidden">
        <MobileNav activeLink="notifications" />
      </div>
    </div>
  )
}
