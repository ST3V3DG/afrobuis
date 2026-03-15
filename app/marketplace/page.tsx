import { redirect } from "next/navigation";
import { AddMarketplacePostButton } from "@/components/add-marketplace-post-button";
import { MarketplaceFeed } from "@/components/marketplace-feed";
import { MobileNav } from "@/components/mobile-nav";
import { RightPanel } from "@/components/right-panel";
import { Sidebar } from "@/components/sidebar";
import { getPosts } from "@/server/post";
import { getAuthUser } from "@/server/user";

export default async function HomePage() {
  const authUser = await getAuthUser();

  if (!authUser) {
    redirect("/auth/login");
  }

  const posts = await getPosts("annonce_marketplace");

  return (
    <div className="bg-background">
      <div className="grid grid-cols-4 grid-rows-1 max-w-7xl min-h-screen mx-auto">
        {/* Sidebar - Hidden on mobile */}
        <div className="hidden lg:block w-64 h-screen sticky top-0 row-start-1 col-span-1">
          <Sidebar user={authUser} />
        </div>

        {/* Main Feed */}
        <MarketplaceFeed posts={posts} />

        {/* Right Panel - Hidden on mobile and tablet */}
        <div className="hidden lg:block h-screen sticky top-0 overflow-y-scroll row-start-1">
          <RightPanel />
        </div>

        {/* Add marketplace post button */}
        <div className="sticky top-0 h-[calc(100vh-4.5rem)] lg:h-screen col-span-full lg:col-start-2 lg:col-end-4 row-start-1 pointer-events-none">
          <div className="size-full relative">
            <AddMarketplacePostButton className="absolute bottom-4 right-4 pointer-events-auto" />
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="lg:hidden">
        <MobileNav activeLink="marketplace" user_id={authUser.id} />
      </div>
    </div>
  );
}
