import { redirect } from "next/navigation";
import { MarketplaceFeed } from "@/components/marketplace-feed";
import { MobileNav } from "@/components/mobile-nav";
import { PostDetails } from "@/components/post-details";
import { RightPanel } from "@/components/right-panel";
import { Sidebar } from "@/components/sidebar";
import { getPost } from "@/server/post";
import { getAuthUser } from "@/server/user";

export default async function MarketplacePostDetailsPage({
	params,
}: {
	params: Promise<{ id: string }>;
}) {
	const authUser = await getAuthUser();

	if (!authUser) {
		redirect("/auth/login");
	}

	const { id } = await params;

	const post = await getPost(Number(id));

	// if (!post) {
	// 	redirect("/404");
	// }

	return (
		<div className="min-h-screen bg-background">
			<div className="flex max-w-7xl mx-auto">
				{/* Sidebar - Hidden on mobile */}
				<div className="hidden lg:block w-64 shrink-0 h-screen sticky top-0">
					<Sidebar user={authUser} />
				</div>

				{/* Marketplace Feed */}
				<PostDetails post={post} />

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
