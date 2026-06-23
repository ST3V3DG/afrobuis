"use client";

import { useQuery } from "@tanstack/react-query";
import { AlertTriangle } from "lucide-react";
import { CommentItem } from "@/components/comment-item";
import { Loader } from "@/components/loader";
import type { Comment } from "@/lib/types";
import { getPostComments } from "@/server/comment";

export function CommentsList({ post_id }: { post_id: number }) {
	const commentsQuery = useQuery({
		queryKey: ["post-comments", post_id],
		queryFn: () => getPostComments(post_id),
	});

	if (commentsQuery.isLoading) {
		return <Loader variant="dark" size="md" />;
	}

	if (commentsQuery.error) {
		return (
			<div className="text-foreground/50 flex items-center justify-center h-1/2 gap-2">
				<AlertTriangle />
				<p>Failed to load comments.</p>
			</div>
		);
	}

	if (!commentsQuery?.data || commentsQuery?.data.length === 0) {
		return (
			<div className="h-full text-foreground/50 flex justify-center items-center gap-2">
				<AlertTriangle />
				<p>No comments available.</p>
			</div>
		);
	}

	return (
		<>
			{commentsQuery.data?.map((comment: Comment) => {
				return <CommentItem key={comment.id} comment={comment} />;
			})}
		</>
	);
}
