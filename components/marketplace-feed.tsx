"use client";

import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Header } from "@/components/header";
import { MarketplacePostsList } from "@/components/marketplace-posts-list";
import { SearchBar } from "@/components/search-bar";
import type { Post } from "@/lib/types";
import { getPosts } from "@/server/post";

export function MarketplaceFeed({ initialPosts }: { initialPosts: Post[] }) {
	const [debouncedSearch, setDebouncedSearch] = useState("");

	const {
		data: posts,
		isPending,
		isFetching,
		error,
	} = useQuery({
		queryKey: ["posts", "annonce_marketplace", debouncedSearch],
		queryFn: () => getPosts("annonce_marketplace", debouncedSearch),
		initialData: debouncedSearch === "" ? initialPosts : undefined,
		placeholderData: (prev) => prev,
	});

	return (
		<div className="col-span-full lg:col-span-2 lg:col-start-2 lg:col-end-4 border-x overflow-hidden row-start-1">
			{/* Header */}
			<Header title="Marketplace">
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
				isPending={isPending}
				isFetching={isFetching}
				error={error}
			/>
		</div>
	);
}
