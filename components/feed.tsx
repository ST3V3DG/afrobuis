import { Composer } from "@/components/composer";
import { Header } from "@/components/header";
import { PostsList } from "@/components/posts-list";
import type { Post, PostType, User } from "@/lib/types";
import { getPosts } from "@/server/post";
import { getAuthUser } from "@/server/user";

export async function Feed({
	post_type = "annonce_globale",
	title = "Announcements",
}: {
	post_type?: PostType;
	title?: string;
}) {
	const posts: Post[] = await getPosts(post_type);
	const user = await getAuthUser();
	return (
		<div className="col-span-full lg:col-span-2 lg:col-start-2 lg:col-end-4 border-x overflow-hidden row-start-1">
			{/* Header */}
			<Header title={title} />

			{/* Post Composer */}
			<div className="border-b bg-card">
				<Composer
					className="[&_textarea]:min-h-[120px]"
					action="add_post"
					placeholder="Want to post something?"
					post_type={post_type}
					user={user as User}
				/>
			</div>

			{/* Posts */}
			<PostsList posts={posts} />
		</div>
	);
}
