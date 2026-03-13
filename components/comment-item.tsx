"use client";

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
import { useAuth } from "@/hooks/use-auth";
import type { Comment, User } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useAuthStore } from "@/state/user-store";

export function CommentItem({
	comment,
	isReply = false,
}: {
	comment: Comment;
	isReply?: boolean;
}) {
	const [isExpanded, setIsExpanded] = useState(false);
	const [activeReplyId, setActiveReplyId] = useState<number | null>(null);
	const user = useAuth();

	const replyInputRef = useRef<HTMLDivElement>(null);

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
						<Button
							onClick={() =>
								setActiveReplyId(isReplying ? null : comment.id)
							}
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
							variant="ghost"
							size="sm"
						>
							<MessageCircle
								className="size-4"
								aria-hidden="true"
							/>
							Reply
						</Button>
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
									action="add_reply"
									onCancel={() => setActiveReplyId(null)}
									isReply={true}
									post_id={comment.post_id}
									comment={comment}
									user={user as User}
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
