import { AlertTriangle } from "lucide-react";
import { Loader } from "@/components/loader";
import { PostItem } from "@/components/post-item";
import type { Post } from "@/lib/types";

export function PostsList({
	posts,
	isPending,
	isFetching,
	error,
}: {
	posts: Post[] | undefined;
	isPending: boolean;
	isFetching: boolean;
	error: Error | null;
}) {
	if (isPending) {
		return (
			<div className="flex items-center justify-center h-1/2">
				<Loader size="md" />
			</div>
		);
	}

	if (error) {
		return (
			<div className="text-foreground/50 flex items-center justify-center h-1/2 gap-2">
				<AlertTriangle />
				<p>Failed to load posts.</p>
			</div>
		);
	}

	if (!posts || posts.length === 0) {
		return (
			<div className="text-foreground/50 flex items-center justify-center h-1/2 gap-2">
				<AlertTriangle />
				<p>No posts available.</p>
			</div>
		);
	}

	return (
		<div className="relative">
			{isFetching && (
				<div className="absolute top-2 right-2 z-10">
					<Loader size="sm" />
				</div>
			)}
			<div className="divide-y divide-border">
				{posts.map((post, index) => (
					<div
						key={post.id}
						className="animate-in slide-in-from-top-2 duration-300"
						style={{ animationDelay: `${index * 100}ms` }}
					>
						<PostItem post={post} />
					</div>
				))}
			</div>
		</div>
	);
}
