"use client";

import { useQuery } from "@tanstack/react-query";
import { PostItem } from "@/components/post-item";
import type { Post, User } from "@/lib/types";
import { getUserPosts } from "@/server/user";

export function UserPostsList({ user }: { user: User | null }) {
	const userPostsQuery = useQuery({
		queryKey: ["user-posts", user?.id],
		queryFn: () => getUserPosts({ user_id: user?.id }),
		enabled: !!user,
	});

	return (
		<div className="divide-y divide-border">
			{userPostsQuery.data?.map((post: Post, index: number) => (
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
