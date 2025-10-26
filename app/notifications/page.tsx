import { Sidebar } from "@/components/sidebar"
import { NotificationsList } from "@/components/notifications-list"
import { MobileNav } from "@/components/mobile-nav"
// import { Bell } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle";
import Image from "next/image";

export default function NotificationsPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="flex max-w-7xl mx-auto">
        {/* Sidebar - Hidden on mobile */}
        <div className="hidden lg:block w-64 shrink-0 h-screen sticky top-0">
          <Sidebar />
        </div>

        {/* Main Content */}
        <div className="flex-1 border-x">
          {/* Header */}
          <div className="sticky top-0 bg-background/80 backdrop-blur-md border-b p-4">
            <div className="flex items-center justify-between lg:justify-start space-x-3">
              {/* <Bell className="size-6 text-primary hidden lg:block" /> */}
              <h1 className="text-xl font-bold text-foreground hidden lg:block">
                Notifications
              </h1>
              <div className="lg:hidden w-36">
                <Image src="/images/full-logo.png" priority={false} alt={`${process.env.NEXT_PUBLIC_APP_NAME} logo`} width={500} height={100}/>
              </div>              
              <ThemeToggle className="lg:hidden" />
            </div>
          </div>

          {/* Notifications */}
          <NotificationsList />
        </div>

        {/* Right Panel - Hidden on mobile and tablet */}
        <div className="hidden xl:block w-80 p-4 h-screen sticky top-0 overflow-y-scroll">
          <div className="space-y-4">
            {/* Notification settings or filters could go here */}
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="lg:hidden">
        <MobileNav activeLink="notifications" />
      </div>
    </div>
  );
}
