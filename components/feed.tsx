"use client";

import { useMutation, useQuery } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { toast } from "sonner";
import { Composer } from "@/components/composer";
import { Header } from "@/components/header";
import { PostsList } from "@/components/posts-list";
import { useAuth } from "@/hooks/use-auth";
import type { AddPostType } from "@/lib/types";
import { addPost, getPosts } from "@/server/post";

export function Feed() {
	const { user } = useAuth();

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

	const handlePostSubmit = (content: string, location: string | undefined, post_type?: string) => {
		if (content.trim()) {
			addPostMutation.mutate({
				user_id: user?.id as number,
				title: "announcement",
				content: content.trim(),
				post_type: post_type,
				localisation: location,
				tag: [1],
			});
		}
	};

	const postsQuery = useQuery({
		queryKey: ["posts"],
		queryFn: async () => getPosts(),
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
					post_type="annonce_job"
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
