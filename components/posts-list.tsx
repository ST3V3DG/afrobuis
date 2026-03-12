import { AlertTriangle } from "lucide-react";
import { PostItem } from "@/components/post-item";
import type { Post } from "@/lib/types";

export async function PostsList({ posts }: { posts: Post[] }) {

	if (posts.length === 0) {
		return (
			<div className="text-foreground/50 flex items-center justify-center h-1/2 gap-2">
				<AlertTriangle />
				<p>No posts available.</p>
			</div>
		);
	}

	return (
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
	);
}
