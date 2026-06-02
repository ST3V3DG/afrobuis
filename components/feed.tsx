"use client";

import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Composer } from "@/components/composer";
import { Header } from "@/components/header";
import { MobileNav } from "@/components/mobile-nav";
import { PostsList } from "@/components/posts-list";
import { SearchBar } from "@/components/search-bar";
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
		isPending,
		isFetching,
		error,
	} = useQuery({
		queryKey: ["posts", post_type, debouncedSearch],
		queryFn: () => getPosts(post_type, debouncedSearch),
		initialData: debouncedSearch === "" ? initialPosts : undefined,
		placeholderData: (prev) => prev,
	});

	return (
		<div className="grid grid-rows-[auto_1fr_auto] col-span-full lg:col-span-2 lg:col-start-2 lg:col-end-4 border-x overflow-x-hidden overflow-y-scroll row-start-1">
			<div>
				{/* Header */}
				<Header title={title}>
					<div className="w-full">
						<SearchBar
							onSearch={setDebouncedSearch}
							placeholder={`Search ${title.toLowerCase()}...`}
						/>
					</div>
				</Header>

				{/* Post Composer */}
				<div className="border-b bg-card">
					<Composer
						className="[&_textarea]:min-h-30"
						action="add_post"
						placeholder="Want to post something?"
						post_type={post_type}
						user={user}
					/>
				</div>
			</div>

			{/* Posts */}
			<PostsList
				posts={posts}
				isPending={isPending}
				isFetching={isFetching}
				error={error}
			/>

			{/* Mobile Navigation */}
			<div className="lg:hidden">
				<MobileNav activeLink={activeLink} user_id={user.id} />
			</div>
		</div>
	);
}
