"use client";

import { useQuery } from "@tanstack/react-query";
import { Header } from "@/components/header";
import { MobileNav } from "@/components/mobile-nav";
import { Sidebar } from "@/components/sidebar";
import { UserPostsList } from "@/components/user-posts-list";
import { UserProfile } from "@/components/user-profile";
import { useAuth } from "@/hooks/use-auth";
import type { Post } from "@/lib/types";
import { getUserPosts } from "@/server/user";

export default function ProfilePage() {
	const { user } = useAuth();

	const userPostsQuery = useQuery({
		queryKey: ["user-posts", user?.id],
		queryFn: () => getUserPosts({ user_id: user?.id }),
		enabled: !!user,
	});

	return (
		<div className="min-h-screen bg-background">
			<div className="flex max-w-7xl mx-auto">
				{/* Sidebar - Hidden on mobile */}
				<div className="hidden lg:block w-64 shrink-0 h-screen sticky top-0">
					<Sidebar />
				</div>

				{/* Main Content */}
				<div className="flex-1 border-x overflow-hidden">
					{/* Header */}
					<Header title="Profile" />

					{/* Profile */}
					<div className="p-4">
						<UserProfile
							posts={userPostsQuery.data as Post[]}
							user={user}
						/>
					</div>

					{/* Posts */}

					<UserPostsList
						error={userPostsQuery.error?.message}
						isError={userPostsQuery.isError}
						isLoading={
							userPostsQuery.isLoading ||
							!userPostsQuery.isEnabled
						}
						posts={userPostsQuery.data}
					/>
				</div>

				{/* Right Panel - Hidden on mobile and tablet */}
				<div className="hidden xl:block w-80 p-4 h-screen sticky top-0 overflow-y-scroll">
					<div className="space-y-4">
						{/* Additional profile info or suggestions could go here */}
					</div>
				</div>
			</div>

			{/* Mobile Navigation */}
			<div className="lg:hidden">
				<MobileNav activeLink="profile" />
			</div>
		</div>
	);
}
