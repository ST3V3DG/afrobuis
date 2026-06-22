import { AlertTriangle } from "lucide-react";
import { Loader } from "@/components/loader";
import { MarketplacePostItem } from "@/components/marketplace-post-item";
import type { Post } from "@/lib/types";

export function MarketplacePostsList({
	posts,
	isLoading,
	error,
}: {
	posts: Post[] | undefined;
	isLoading: boolean;
	error: Error | null;
}) {
	if (isLoading) {
		return (
			<div className="h-full flex justify-center items-center">
				<Loader />
			</div>
		);
	}

	if (error) {
		return (
			<div className="h-full text-foreground/50 flex justify-center items-center gap-2">
				<AlertTriangle />
				<p>Failed to load posts.</p>
			</div>
		);
	}

	if (!posts || posts.length === 0) {
		return (
			<div className="h-full text-foreground/50 flex justify-center items-center gap-2">
				<AlertTriangle />
				<p>No posts available.</p>
			</div>
		);
	}

	return (
		<div className="grid grid-cols-2 justify-evenly overflow-x-hidden overflow-y-scroll py-4 px-2 gap-2 lg:px-4 lg:gap-4">
			{posts.map((post, index) => (
				<div
					key={post.id}
					className="animate-in slide-in-from-top-2 duration-300 my-4"
					style={{ animationDelay: `${index * 100}ms` }}
				>
					<MarketplacePostItem post={post} />
				</div>
			))}
		</div>
	);
}
