import { AddMarketplacePostButton } from "@/components/add-marketplace-post-button";
import { MobileNav } from "@/components/mobile-nav";
import { RightPanel } from "@/components/right-panel";
import { Sidebar } from "@/components/sidebar";
import type { User } from "@/lib/types";

export async function MainStructure({
  activeLink,
  children,
  user,
}: {
  activeLink: string;
  children: React.ReactNode;
  user: User;
}) {
  return (
    <>
      <div className="bg-background">
        <div className="grid grid-cols-4 grid-rows-1 max-w-7xl min-h-screen mx-auto">
          {/* Sidebar - Hidden on mobile */}
          <div className="hidden lg:block w-64 h-screen sticky top-0 row-start-1 col-span-1">
            <Sidebar user={user} />
          </div>

          {/* Main Feed */}
          {children}

          {/* Add marketplace post button */}
          <div className="sticky top-0 h-[calc(100vh-4.5rem)] lg:h-screen col-span-full lg:col-start-2 lg:col-end-4 row-start-1 pointer-events-none">
            <div className="size-full relative">
              <AddMarketplacePostButton className="absolute bottom-4 right-4 shadow-lg pointer-events-auto" />
            </div>
          </div>

          {/* Right Panel - Hidden on mobile and tablet */}
          <div className="hidden lg:block h-screen sticky top-0 overflow-y-scroll row-start-1 col-span-1">
            <RightPanel />
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="lg:hidden">
        <MobileNav activeLink={activeLink} user_id={user.id} />
      </div>
    </>
  );
}
