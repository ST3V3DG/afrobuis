import { PostItem } from "@/components/post-item";
import type { Post, User } from "@/lib/types";
import { getUserPosts } from "@/server/user";

export async function UserPostsList({ user }: { user: User }) {
	const userPosts = await getUserPosts({ user_id: user.id });

	return (
		<div className="divide-y divide-border">
			{userPosts?.map((post: Post, index: number) => (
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
