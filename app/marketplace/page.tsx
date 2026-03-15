import { redirect } from "next/navigation";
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
		<div className="min-h-screen bg-background">
			<div className="flex max-w-7xl mx-auto">
				{/* Sidebar - Hidden on mobile */}
				<div className="hidden lg:block w-64 shrink-0 h-screen sticky top-0">
					<Sidebar user={authUser} />
				</div>

				{/* Main Feed */}
				<MarketplaceFeed posts={posts} />

				{/* Right Panel - Hidden on mobile and tablet */}
				<div className="hidden lg:block shrink-0 h-screen sticky top-0 overflow-y-scroll">
					<RightPanel />
				</div>
			</div>

			{/* Mobile Navigation */}
			<div className="lg:hidden">
				<MobileNav activeLink="marketplace" user_id={authUser.id} />
			</div>
		</div>
	);
}
