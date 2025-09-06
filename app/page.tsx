import { Sidebar } from "@/components/sidebar"
import { Feed } from "@/components/feed"
import { RightPanel } from "@/components/right-panel"
import { MobileNav } from "@/components/mobile-nav"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="flex max-w-7xl mx-auto">
        {/* Sidebar - Hidden on mobile */}
        <div className="hidden lg:block w-64 shrink-0 h-screen sticky top-0">
          <Sidebar />
        </div>

        {/* Main Feed */}
        <Feed />

        {/* Right Panel - Hidden on mobile and tablet */}
        <div className="hidden lg:block shrink-0 h-screen sticky top-0 overflow-y-scroll">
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
