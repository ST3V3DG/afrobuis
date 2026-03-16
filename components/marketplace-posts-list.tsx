import { AlertTriangle } from "lucide-react";
import { MarketplacePostItem } from "@/components/marketplace-post-item";
import type { Post } from "@/lib/types";

export async function MarketplacePostsList({ posts }: { posts: Post[] }) {
	if (posts.length === 0) {
		return (
			<div className="text-foreground/50 flex items-center justify-center h-[calc(100%-5rem)] gap-2">
				<AlertTriangle />
				<p>No posts available.</p>
			</div>
		);
	}

	return (
		<div className="grid grid-cols-2 justify-evenly py-4 px-2 gap-2">
			{posts.map((post, index) => (
				<div
					key={post.id}
					className="animate-in slide-in-from-top-2 duration-300"
					style={{ animationDelay: `${index * 100}ms` }}
				>
					<MarketplacePostItem post={post} />
				</div>
			))}
		</div>
	);
}
