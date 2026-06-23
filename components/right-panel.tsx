"use client";

import { TrendingUp } from "lucide-react";
import { useState } from "react";
import { SearchBar } from "@/components/search-bar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// import { UserAvatar } from "@/components/user-avatar";

const trendingTopics = [
	{ tag: "#AfroBuiss", posts: "12.5K posts" },
	{ tag: "#TechAfrica", posts: "8.2K posts" },
	{ tag: "#Innovation", posts: "15.7K posts" },
	{ tag: "#Startup", posts: "9.1K posts" },
];

const _suggestedUsers = [
	{ id: 1, name: "Sarah Johnson", username: "@sarahj", followers: "2.1K" },
	{ id: 2, name: "Michael Chen", username: "@mchen", followers: "1.8K" },
	{ id: 3, name: "Amara Okafor", username: "@amarao", followers: "3.2K" },
];

export function RightPanel() {
	const [_debouncedSearch, setDebouncedSearch] = useState("");
	const title = "";

	return (
		<div className="h-full px-4 space-y-4">
			<SearchBar
				onSearch={setDebouncedSearch}
				placeholder={`Search ${title.toLowerCase()}...`}
			/>
			{/* Trending Topics */}
			<Card className="rounded-lg">
				<CardHeader>
					<CardTitle className="flex items-center space-x-4">
						<TrendingUp className="size-5 text-primary" />
						<span>What's happening</span>
					</CardTitle>
				</CardHeader>
				<CardContent className="space-y-3">
					{trendingTopics.map((topic, _index) => (
						<div
							key={topic.tag}
							className="hover:bg-muted p-2 rounded-lg cursor-pointer"
						>
							<p className="font-semibold text-foreground">
								{topic.tag}
							</p>
							<p className="text-sm text-muted-foreground">
								{topic.posts}
							</p>
						</div>
					))}
				</CardContent>
			</Card>

			{/* Who to Follow */}
			{/*<Card className="rounded-lg">
				<CardHeader>
					<CardTitle className="flex items-center space-x-2">
						<Users className="size-5 text-primary" />
						<span>Who to follow</span>
					</CardTitle>
				</CardHeader>
				<CardContent className="space-y-4">
					{suggestedUsers.map((user, _index) => (
						<div
							key={user.id}
							className="flex items-center justify-between"
						>
							<div className="flex items-center space-x-3">
								<UserAvatar user={user} />
								<div>
									<p className="font-semibold text-foreground">
										{user.name}
									</p>
									<p className="text-sm text-muted-foreground">
										{user.username} • {user.followers}{" "}
										followers
									</p>
								</div>
							</div>
							<Button
								size="sm"
								className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg cursor-pointer"
							>
								Follow
							</Button>
						</div>
					))}
				</CardContent>
			</Card>*/}
		</div>
	);
}
