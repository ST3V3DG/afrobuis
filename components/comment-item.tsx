"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { formatDistanceToNow } from "date-fns";
import { AnimatePresence, motion } from "framer-motion";
import {
	CircleSlashed,
	CornerDownRight,
	Link,
	// Heart,
	MessageCircle,
	MoreHorizontal,
	// Share2,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Composer } from "@/components/composer";
// import Li{keButton from "@/components/like-button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { Comment } from "@/lib/types";
import { cn } from "@/lib/utils";
import { addComment } from "@/server/comment";

export function CommentItem({
	comment,
	isReply = false,
}: {
	comment: Comment;
	isReply?: boolean;
}) {
	const [isLiked, setIsLiked] = useState(comment.isLiked);
	const [likesCount, setLikesCount] = useState(comment.likes);
	const [isExpanded, setIsExpanded] = useState(false);
	const [activeReplyId, setActiveReplyId] = useState<number | null>(null);

	const replyInputRef = useRef<HTMLDivElement>(null);
	const queryClient = useQueryClient();

	const commentMutation = useMutation({
		mutationFn: addComment,
		onSuccess: (response) => {
			if (response.status === "success") {
				toast.success("Success !", {
					description: "Reply added successfully !",
				});
			}

			const newReply = response?.data.data;

			queryClient.setQueryData(
				["post-comments", comment.post_id],
				(old: any) => {
					if (!old) return old;

					const addReplyToTree = (
						comments: Comment[],
						parentId: number,
						newReply: Comment,
					): Comment[] => {
						return comments.map((comment) => {
							if (comment.id === parentId) {
								return {
									...comment,
									replies: [
										...(comment.replies || []),
										newReply,
									],
								};
							} else if (
								comment.replies &&
								comment.replies.length > 0
							) {
								return {
									...comment,
									replies: addReplyToTree(
										comment.replies,
										parentId,
										newReply,
									),
								};
							}
							return comment;
						});
					};

					const newComments = addReplyToTree(
						old.data.data.data,
						comment.id,
						newReply,
					);

					return {
						...old,
						data: {
							...old.data,
							data: {
								...old.data.data,
								data: newComments,
							},
						},
					};
				},
			);

			setActiveReplyId(null);
		},
		onError: (error: AxiosError<{ message: string }>) => {
			toast.error("Operation failed !", {
				description:
					error.message ||
					"Oops ! Something went wrong. Try again please.",
			});
		},
	});

	const handleLike = () => {
		if (isLiked) {
			setLikesCount((prev) => prev - 1);
		} else {
			setLikesCount((prev) => prev + 1);
		}
		setIsLiked(!isLiked);
	};

	const handleAddReply = (content: string) => {
		commentMutation.mutate({
			post_id: Number(comment.post_id),
			parent_id: Number(comment.id),
			content: content.trim(),
		});
	};

	const isReplying = activeReplyId === comment.id;

	useEffect(() => {
		if (isReplying && replyInputRef.current) {
			const textarea = replyInputRef.current.querySelector("textarea");
			if (textarea) {
				setTimeout(() => textarea.focus(), 100);
			}
		}
	}, [isReplying]);

	const commentId = `comment-${comment.id}`;
	const repliesId = `replies-${comment.id}`;

	return (
		<motion.article
			initial={{ opacity: 0, y: 10 }}
			animate={{ opacity: 1, y: 0 }}
			exit={{ opacity: 0, height: 0 }}
			className={cn(
				"relative group p-6",
				isReply ? "ml-8 pl-4 border-l-2 border-border/40" : "",
			)}
			id={commentId}
			aria-label={`Comment by ${comment.user.name}`}
		>
			<div className="flex gap-4">
				<Avatar
					className={cn(
						"border border-border/50",
						isReply ? "size-8" : "size-10",
					)}
				>
					<AvatarImage
						src={comment.user.profile_photo_path}
						alt={`${comment.user.name}'s avatar`}
					/>
					<AvatarFallback className="bg-primary/10 text-primary font-semibold uppercase">
						{comment.user.name
							?.split(" ")
							.map((chunk) => chunk[0])
							.join("")}
					</AvatarFallback>
				</Avatar>

				<div className="flex-1 space-y-1.5">
					{/* Header */}
					<header className="flex items-center justify-between">
						<div className="flex items-center gap-2">
							<span className="text-sm font-semibold text-foreground">
								{comment.user.name}
							</span>
							<span className="text-xs text-muted-foreground">
								@{comment.user.username}
							</span>
							<time
								className="text-xs text-muted-foreground"
								dateTime={comment.created_at}
								// aria-label={`Posted at ${comment.created_at}`}
							>
								•{" "}
								{formatDistanceToNow(comment.created_at, {
									addSuffix: true,
								})}
							</time>
						</div>
						<DropdownMenu>
							<DropdownMenuTrigger asChild>
								<Button
									variant="ghost"
									size="icon"
									type="button"
									className="size-6 opacity-0 group-hover:opacity-100 transition-opacity focus:opacity-100 rounded-xs"
									aria-label={`More options for ${comment.user.name}'s comment`}
									aria-haspopup="true"
								>
									<MoreHorizontal
										className="size-4 text-muted-foreground"
										aria-hidden="true"
									/>
								</Button>
							</DropdownMenuTrigger>
							<DropdownMenuContent className="rounded-xs">
								<DropdownMenuItem className="p-0 rounded-xs">
									<Button
										variant="link"
										className="w-full p-0 cursor-pointer justify-start"
									>
										<Link className="mr-1" />
										Share
									</Button>
								</DropdownMenuItem>
								<DropdownMenuItem className="p-0 rounded-xs">
									<Button
										variant="link"
										className="w-full p-0 cursor-pointer justify-start"
									>
										<CircleSlashed className="mr-1" />
										Report
									</Button>
								</DropdownMenuItem>
							</DropdownMenuContent>
						</DropdownMenu>
					</header>

					{/* Content */}
					<p className="text-sm text-foreground/90 leading-relaxed">
						{comment.content}
					</p>

					{/* Actions */}
					<nav
						className="flex items-center gap-4 pt-1"
						aria-label="Comment actions"
					>
						{/*<LikeButton
              post={post}
              className={cn(
                "flex items-center gap-1.5 text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded",
                isLiked
                  ? "text-red-500"
                  : "text-muted-foreground hover:text-foreground",
              )}
              aria-label={
                isLiked
                  ? `Unlike comment (${likesCount} likes)`
                  : `Like comment (${likesCount} likes)`
              }
              aria-pressed={isLiked}
            >
              <Heart
                className={cn("size-3.5", isLiked && "fill-current")}
                aria-hidden="true"
              />
              <span aria-live="polite" aria-atomic="true">
                {likesCount}
              </span>
            </LikeButton>*/}
						<button
							onClick={() =>
								setActiveReplyId(isReplying ? null : comment.id)
							}
							type="button"
							className={cn(
								"flex items-center gap-1.5 text-xs font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded",
								isReplying
									? "text-primary"
									: "text-muted-foreground hover:text-foreground",
							)}
							aria-label={
								isReplying
									? "Cancel reply"
									: `Reply to ${comment.user.name}`
							}
							aria-expanded={isReplying}
							aria-controls={
								isReplying
									? `reply-input-${comment.id}`
									: undefined
							}
						>
							<MessageCircle
								className="size-4"
								aria-hidden="true"
							/>
							Reply
						</button>
						{/*<button
							type="button"
							className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded"
							aria-label={`Share ${comment.user.name}'s comment`}
						>
							<Share2 className="size-3.5" aria-hidden="true" />
							Share
						</button>*/}
					</nav>

					{/* Inline Reply Input */}
					<AnimatePresence>
						{isReplying && (
							<motion.div
								ref={replyInputRef}
								initial={{ opacity: 0, height: 0 }}
								animate={{ opacity: 1, height: "auto" }}
								exit={{ opacity: 0, height: 0 }}
								className="overflow-hidden"
								id={`reply-input-${comment.id}`}
								role="region"
								aria-label={`Reply to ${comment.user.name}`}
							>
								<Composer
									autoFocus
									className="[&_textarea]:text-sm border"
									placeholder={`Reply to ${comment.user.name}...`}
									onSubmit={handleAddReply}
									onCancel={() => setActiveReplyId(null)}
									isReply={true}
								/>
							</motion.div>
						)}
					</AnimatePresence>
				</div>
			</div>

			{/* Nested Replies */}
			{comment.replies && comment.replies.length > 0 && (
				<section
					className="mt-4 space-y-4"
					id={repliesId}
					aria-label={`${comment.replies.length} ${
						comment.replies.length === 1 ? "reply" : "replies"
					}`}
				>
					{isExpanded ? (
						<AnimatePresence>
							{comment.replies.map((reply) => (
								<CommentItem
									key={reply.id}
									comment={reply}
									isReply={true}
								/>
							))}
						</AnimatePresence>
					) : null}

					<Button
						onClick={() => setIsExpanded(!isExpanded)}
						variant="link"
						className="ml-12 text-xs font-medium text-primary hover:underline flex items-center gap-1 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-0 p-1 rounded-xs cursor-pointer"
						aria-label={
							isExpanded
								? "Hide replies"
								: `Show ${comment.replies.length} replies`
						}
						aria-expanded={isExpanded}
						aria-controls={repliesId}
					>
						{isExpanded ? (
							<div
								className="h-[1px] w-4 bg-primary/50 mr-1"
								aria-hidden="true"
							/>
						) : (
							<CornerDownRight
								className="size-3"
								aria-hidden="true"
							/>
						)}
						{isExpanded
							? "Hide replies"
							: `Show ${comment.replies.length} ${
									comment.replies.length === 1
										? "reply"
										: "replies"
								}`}
					</Button>
				</section>
			)}
		</motion.article>
	);
}
