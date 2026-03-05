"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { toast } from "sonner";
import { Composer } from "@/components/composer";
import { Header } from "@/components/header";
import { PostsList } from "@/components/posts-list";
import { apiClient } from "@/lib/axios";
import type { AddPostType, Post, PostType, User } from "@/lib/types";
import { addPost } from "@/server/post";
import { useAuthStore } from "@/state/user-store";

export function Feed({
	post_type = "annonce_job",
	user,
}: {
	post_type?: PostType;
	user: User;
}) {
	const token = useAuthStore((state) => state.token);

	const addPostMutation = useMutation({
		mutationFn: (data: AddPostType) => addPost(data),
		onSuccess: (response) => {
			if (response.status === "success") {
				toast.success("Success", {
					description: response.message || "Post added.",
				});
			} else {
				toast.error("Post add failed !", {
					description:
						response.message || "Failed to send your post.",
				});
			}
		},
		onError: (error: AxiosError<{ message: string }>) => {
			toast.error("Operation failed !", {
				description:
					error.message ||
					"Oops ! Something went wrong. Try again please.",
			});
		},
	});

	const handlePostSubmit = (post: AddPostType) => {
		if (post.content.trim()) {
			addPostMutation.mutate({
				user_id: user.id,
				title: post.title ?? "announcement",
				content: post.content.trim(),
				post_type: post.post_type,
				images: post.images,
				location: post.location,
				// tags: [1],
			});
		}
	};

	const postsQuery = useQuery({
		queryKey: ["posts"],
		queryFn: async (): Promise<Post[] | null> => {
			try {
				if (!token) {
					throw new Error("Authentication token not found");
				}

				const response = await apiClient.get(
					`/api/v1/annonces?post_type=${post_type}`,
					{
						headers: {
							Authorization: `Bearer ${token}`,
						},
					},
				);

				return response.data.data.data.data;
			} catch (error: any) {
				console.error(error.response.data.message);
				throw new Error(error.response.data.message);
			}
		},
		refetchOnWindowFocus: false,
	});

	return (
		<div className="flex-1 border-x overflow-hidden">
			{/* Header */}
			<Header title="Home" />

			{/* Post Composer */}
			<div className="border-b bg-card">
				<Composer
					className="[&_textarea]:min-h-[120px]"
					onSubmit={handlePostSubmit}
					placeholder="What's happening?"
					post_type={post_type}
				/>
			</div>

			{/* Posts */}
			<PostsList
				error={postsQuery.error?.message}
				isError={postsQuery.isError}
				isLoading={postsQuery.isLoading}
				posts={postsQuery.data}
			/>
		</div>
	);
}
