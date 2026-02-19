import { AlertTriangle } from "lucide-react";
import { Loader } from "@/components/loader";
import { PostItem } from "@/components/post-item";
import type { Post } from "@/lib/types";

export function UserPostsList({
	error,
	isError = false,
	isLoading = true,
	posts,
}: {
	error?: string;
	isError: boolean;
	isLoading: boolean;
	posts?: Post[] | null;
}) {
	if (isLoading) {
		return <Loader size="md" />;
	}

	if (isError) {
		console.log("Error when fetching posts: ", error);
		return (
			<div className="text-foreground/50 flex items-center justify-center h-1/2 gap-2">
				<AlertTriangle />
				<p>Unable to load posts. Please try again later.</p>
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
		<div className="divide-y divide-border">
			{posts.map((post: Post, index: number) => (
				<div
					key={post.id}
					className="animate-in slide-in-from-top-2 duration-300"
					style={{ animationDelay: `${index * 100}ms` }}
				>
					<PostItem post={post} />
				</div>
			))}
		</div>
	);
}
