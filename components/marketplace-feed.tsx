"use client";

import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Header } from "@/components/header";
import { MarketplacePostsList } from "@/components/marketplace-posts-list";
import { SearchBar } from "@/components/search-bar";
import type { Post, User } from "@/lib/types";
import { getPosts } from "@/server/post";
import { MobileNav } from "@/components/mobile-nav";

export function MarketplaceFeed({
	initialPosts,
	user,
}: {
	initialPosts: Post[];
	user: User;
}) {
	const [debouncedSearch, setDebouncedSearch] = useState("");

	const {
		data: posts,
		isLoading,
		error,
	} = useQuery({
		queryKey: ["posts", "annonce_marketplace", debouncedSearch],
		queryFn: () => getPosts("annonce_marketplace", debouncedSearch),
		initialData: debouncedSearch === "" ? initialPosts : undefined,
		placeholderData: (prev) => prev,
	});

	return (
		<div className="col-span-full lg:col-span-2 lg:col-start-2 lg:col-end-4 border-x overflow-x-hidden row-start-1 grid lg:grid-rows-[auto_1fr_auto] grid-rows-[auto_1fr] grid-cols-1">
			{/* Header */}
			<Header title="Marketplace" showCategories={true}>
				<div className="w-full">
					<SearchBar
						onSearch={setDebouncedSearch}
						placeholder="Search products..."
					/>
				</div>
			</Header>

			{/* Posts */}
			<MarketplacePostsList
				posts={posts}
				isLoading={isLoading}
				error={error}
			/>

			{/* Mobile Navigation */}
			<div className="lg:hidden">
				<MobileNav activeLink="/marketplace" user_id={user.id} />
			</div>
		</div>
	);
}
