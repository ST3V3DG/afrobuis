import { Sidebar } from "@/components/sidebar"
import { NotificationsList } from "@/components/notifications-list"
import { MobileNav } from "@/components/mobile-nav"

export default function NotificationsPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-6xl mx-auto flex">
        <div className="hidden lg:block w-64 xl:w-80">
          <Sidebar />
        </div>
        
        <div className="flex-1 min-h-screen border-x border-gray-800">
          <NotificationsList />
        </div>
      </div>
      
      <div className="lg:hidden">
        <MobileNav />
      </div>
    </div>
  )
}
