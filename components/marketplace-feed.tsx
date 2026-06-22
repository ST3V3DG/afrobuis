"use client";

import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { AddMarketplacePostButton } from "@/components/add-marketplace-post-button";
import { Header } from "@/components/header";
import { MarketplacePostsList } from "@/components/marketplace-posts-list";
import { MobileNav } from "@/components/mobile-nav";
import { SearchBar } from "@/components/search-bar";
import type { Post, User } from "@/lib/types";
import { getPosts } from "@/server/post";

export function MarketplaceFeed({
	initialPosts,
	user,
}: {
	initialPosts: Post[];
	user: User;
}) {
	const [debouncedSearch, setDebouncedSearch] = useState("");
	const [selectedCategory, setSelectedCategory] = useState<
		number | undefined
	>();

	const {
		data: posts,
		isLoading,
		error,
	} = useQuery({
		queryKey: [
			"posts",
			"annonce_marketplace",
			debouncedSearch,
			selectedCategory,
		],
		queryFn: () =>
			getPosts("annonce_marketplace", debouncedSearch, selectedCategory),
		initialData:
			debouncedSearch === "" && !selectedCategory
				? initialPosts
				: undefined,
		placeholderData: (prev) => prev,
	});

	return (
		<div className="col-span-full lg:col-span-2 lg:col-start-2 lg:col-end-4 lg:py-4 overflow-hidden row-start-1 relative">
			<div className="grid lg:grid-rows-[auto_1fr] grid-rows-[auto_1fr_auto] grid-cols-1 lg:border lg:rounded-lg h-screen">
				{/* Header */}
				<Header
					title="Marketplace"
					showCategories={true}
					onCategoryChange={setSelectedCategory}
				>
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

			{/* Add marketplace post button */}
			<AddMarketplacePostButton className="absolute bottom-4 right-4 shadow-lg" />
		</div>
	);
}
