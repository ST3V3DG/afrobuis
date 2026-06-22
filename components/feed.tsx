"use client";

import { useQuery } from "@tanstack/react-query";
import { Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Header } from "@/components/header";
import { MobileNav } from "@/components/mobile-nav";
import { NewPostBar } from "@/components/new-post-bar";
import { PostsList } from "@/components/posts-list";
import { SearchBar } from "@/components/search-bar";
import { UserAvatar } from "@/components/user-avatar";
import type { Post, PostType, User } from "@/lib/types";
import { getPosts } from "@/server/post";

export function Feed({
	activeLink = "/",
	post_type = "annonce_globale",
	title = "Announcements",
	initialPosts,
	user,
}: {
	activeLink: string;
	post_type?: PostType;
	title?: string;
	initialPosts: Post[];
	user: User;
}) {
	const [debouncedSearch, setDebouncedSearch] = useState("");

	const {
		data: posts,
		isLoading,
		error,
	} = useQuery({
		queryKey: ["posts", post_type, debouncedSearch],
		queryFn: () => getPosts(post_type, debouncedSearch),
		initialData: debouncedSearch === "" ? initialPosts : undefined,
		placeholderData: (prev) => prev,
	});

	return (
		<div className="col-span-full lg:col-span-2 lg:col-start-2 lg:col-end-4 lg:py-4 overflow-x-hidden row-start-1">
			<div className="grid lg:grid-rows-[auto_1fr] grid-rows-[auto_1fr_auto] grid-cols-1 lg:border lg:rounded-lg h-screen">
				<div>
					{/* Header */}
					<Header title={title}>
						<div className="w-full">
							<SearchBar
								className="lg:hidden"
								onSearch={setDebouncedSearch}
								placeholder={`Search ${title.toLowerCase()}...`}
							/>
						</div>
					</Header>

					{/* Post Composer */}
					<div className="border-b bg-background">
						<div className="p-4">
							<div className="flex items-center gap-2">
								<Link href={`/users/${user.id}`}>
									<UserAvatar user={user} />
								</Link>
								<NewPostBar user={user} />
							</div>
						</div>
					</div>
				</div>

				{/* Posts */}
				<PostsList posts={posts} isLoading={isLoading} error={error} />

				{/* Mobile Navigation */}
				<div className="lg:hidden">
					<MobileNav activeLink={activeLink} user_id={user.id} />
				</div>
			</div>
		</div>
	);
}
