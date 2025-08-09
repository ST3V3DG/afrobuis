import { Sidebar } from "@/components/sidebar"
import { Feed } from "@/components/feed"
import { RightPanel } from "@/components/right-panel"
import { MobileNav } from "@/components/mobile-nav"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-7xl mx-auto grid grid-cols-4">
        {/* Desktop Sidebar */}
        <div className="hidden lg:block">
          <Sidebar />
        </div>

        {/* Main Content */}
        <div className="col-span-4 lg:col-span-2 min-h-screen border-x border-gray-800">
          <Feed />
        </div>

        {/* Right Panel */}
        <div className="hidden lg:block">
          <RightPanel />
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="lg:hidden">
        <MobileNav activeLink="home" />
      </div>
    </div>
  );
}
