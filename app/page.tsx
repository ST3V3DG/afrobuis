import { Sidebar } from "@/components/sidebar"
import { Feed } from "@/components/feed"
import { RightPanel } from "@/components/right-panel"
import { MobileNav } from "@/components/mobile-nav"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-6xl mx-auto flex">
        {/* Desktop Sidebar */}
        <div className="hidden lg:block w-64 xl:w-80">
          <Sidebar />
        </div>
        
        {/* Main Content */}
        <div className="flex-1 min-h-screen border-x border-gray-800">
          <Feed />
        </div>
        
        {/* Right Panel */}
        <div className="hidden lg:block w-80">
          <RightPanel />
        </div>
      </div>
      
      {/* Mobile Navigation */}
      <div className="lg:hidden">
        <MobileNav />
      </div>
    </div>
  )
}
