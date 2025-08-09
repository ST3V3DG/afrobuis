import { Sidebar } from "@/components/sidebar"
import { UserProfile } from "@/components/user-profile"
import { MobileNav } from "@/components/mobile-nav"

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-7xl mx-auto grid grid-cols-4">
        <div className="hidden lg:block">
          <Sidebar />
        </div>

        <div className="col-span-4 lg:col-span-3 min-h-screen border-x border-gray-800">
          <UserProfile />
        </div>
      </div>

      <div className="lg:hidden">
        <MobileNav activeLink="profile"/>
      </div>
    </div>
  );
}
