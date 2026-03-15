import { Search } from "lucide-react";
import { Composer } from "@/components/composer";
import { Header } from "@/components/header";
import { MarketplacePostsList } from "@/components/marketplace-posts-list";
import { Input } from "@/components/ui/input";
import type { Post } from "@/lib/types";
import { getAuthUser } from "@/server/user";

export async function MarketplaceFeed({ posts }: { posts: Post[] }) {
	const authUser = await getAuthUser();
	return (
		<div className="flex-1 border-x overflow-hidden">
			{/* Header */}
			<Header title="Marketplace">
				<div className="w-full">
					<div className="relative ml-auto max-w-96">
						<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground size-4" />
						<Input
							placeholder="Search messages"
							className="pl-10 w-full bg-muted border-0 focus-visible:ring-2 focus-visible:ring-primary rounded-xs"
						/>
					</div>
				</div>
			</Header>

			{/* Post Composer */}
			<div className="border-b bg-card">
				<Composer
					className="[&_textarea]:min-h-[120px]"
					action="add_post"
					placeholder="Want to post something?"
					post_type="annonce_marketplace"
					user={authUser}
				/>
			</div>

			{/* Posts */}
			<MarketplacePostsList posts={posts} />
		</div>
	);
}
