import { Suspense } from "react";
import { Composer } from "@/components/composer";
import { Header } from "@/components/header";
import { Loader } from "@/components/loader";
import { PostsList } from "@/components/posts-list";
import type { PostType } from "@/lib/types";

export function Feed({ post_type = "annonce_job" }: { post_type?: PostType }) {
	return (
		<div className="flex-1 border-x overflow-hidden">
			{/* Header */}
			<Header title="Home" />

			{/* Post Composer */}
			<div className="border-b bg-card">
				<Composer
					className="[&_textarea]:min-h-[120px]"
					action="add_post"
					placeholder="What's happening?"
					post_type={post_type}
				/>
			</div>

			{/* Posts */}
			<Suspense fallback={<Loader size="md" />}>
				<PostsList post_type={post_type} />
			</Suspense>
		</div>
	);
}
