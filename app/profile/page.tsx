import { Sidebar } from "@/components/sidebar"
import { UserProfile } from "@/components/user-profile"
import { MobileNav } from "@/components/mobile-nav"

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-6xl mx-auto flex">
        <div className="hidden lg:block w-64 xl:w-80">
          <Sidebar />
        </div>
        
        <div className="flex-1 min-h-screen border-x border-gray-800">
          <UserProfile />
        </div>
      </div>
      
      <div className="lg:hidden">
        <MobileNav />
      </div>
    </div>
  )
}
