"use client";

import { formatDistanceToNow } from "date-fns";
import { Bookmark, CircleSlashed, MoreHorizontal } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { type MouseEvent, useState } from "react";
import { CommentButton } from "@/components/comment-button";
import { CommentDialog } from "@/components/comment-dialog";
import { ContactButton } from "@/components/contact-button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { Post } from "@/lib/types";
import { UserAvatar } from "./user-avatar";

export function PostItem({
	post,
	shouldHandlePostClick = true,
}: {
	post: Post;
	shouldHandlePostClick?: boolean;
}) {
	const [isExpanded, setIsExpanded] = useState<boolean>(false);
	const [showDialog, setShowDialog] = useState<boolean>(false);
	const maxLength = 280;
	const router = useRouter();

	const toggleExpanded = (event: MouseEvent) => {
		event.stopPropagation();
		setIsExpanded(!isExpanded);
	};

	const handlePostClick = () => {
		if (shouldHandlePostClick) {
			setShowDialog(true);
		}
	};

	function handleUserNameClick(event: MouseEvent) {
		event.stopPropagation();
		router.push(`/users/${post.user.name}`);
	}

	const renderContent = () => {
		if (post.content.length <= maxLength) {
			return (
				<div className="flex flex-col gap-4">
					<p className="text-foreground whitespace-pre-wrap">
						{post.content}
					</p>
					{post.images && post.images?.length > 0 && (
						<div className="max-h-150 overflow-hidden rounded-xl">
							<Image
								src={
									`${process.env.NEXT_PUBLIC_API_BASE_URL}${post.images[0].path}` ||
									""
								}
								alt={`post ${post.id} image`}
								width={200}
								height={200}
								className="size-full object-cover"
							/>
						</div>
					)}
				</div>
			);
		}

		return (
			<div>
				<p className="text-foreground whitespace-pre-wrap">
					{isExpanded
						? post.content
						: `${post.content.substring(0, maxLength)}...`}
				</p>
				<Button
					variant="link"
					className="p-0 text-primary hover:underline cursor-pointer rounded-lg"
					onClick={toggleExpanded}
					size="sm"
				>
					{isExpanded ? "See less" : "See more"}
				</Button>
			</div>
		);
	};

	return (
		<>
			<div
				className={`p-4  ${shouldHandlePostClick && "cursor-pointer hover:bg-muted/50"}`}
				onClick={handlePostClick}
			>
				<div className="flex-1 min-w-0 gap-4 flex flex-col">
					<div className="flex items-center gap-1 mb-2">
						<UserAvatar
							user={post.user}
							onClick={(event) => event.stopPropagation()}
						/>
						<div className="flex flex-col gap-px">
  						<h3
  							className="font-semibold text-foreground text-nowrap"
  							onClick={(event) =>
  								handleUserNameClick(event)
  							}
  						>
  							{post.user.name}
  						</h3>
							<div className="flex items-center gap-1">
  							<span
  								className="text-muted-foreground text-sm capitalize"
  								onClick={(event) => event.stopPropagation()}
  							>
  								{post.location ?? post.user.adresse}
  							</span>
								<span className="text-muted-foreground">·</span>
								<span className="text-muted-foreground text-nowrap line-clamp-1 overflow-hidden text-ellipsis">
									{formatDistanceToNow(post.created_at, {
										addSuffix: true,
									})}
								</span>
							</div>
						</div>
						<div
							className="ml-auto"
							onClick={(event) => event.stopPropagation()}
						>
							<DropdownMenu>
								<DropdownMenuTrigger className="size-10 flex items-center justify-center">
									<MoreHorizontal className="size-5 cursor-pointer" />
								</DropdownMenuTrigger>
								<DropdownMenuContent className="rounded-lg">
									<DropdownMenuItem className="p-0 rounded-lg">
										<Button
											variant="ghost"
											className="w-full p-0 cursor-pointer justify-start"
										>
											<Bookmark className="mr-1" />
											Register
										</Button>
									</DropdownMenuItem>
									<DropdownMenuItem className="p-0 rounded-lg">
										<Button
											variant="ghost"
											className="w-full p-0 cursor-pointer justify-start"
										>
											<CircleSlashed className="mr-1" />
											Not interested
										</Button>
									</DropdownMenuItem>
								</DropdownMenuContent>
							</DropdownMenu>
						</div>
					</div>

					<div>{renderContent()}</div>

					<div className="flex justify-between">
						<div className="flex items-center justify-start gap-2">
							<CommentButton
								post={post}
								count={post.comments?.length ?? 0}
							/>
							{/*<RepostButton post={post} count={post.numberReposts} />
                     <LikeButton post={post} />
							<ShareButton />*/}
						</div>
						<ContactButton
							onClick={(event) => event.stopPropagation()}
							address={post.user.adresse}
							className="bg-primary/20 text-primary dark:text-white outline"
							email={post.user.email}
							phone={post.user.phone}
						/>
					</div>
				</div>
			</div>
			<CommentDialog
				user={post.user}
				post={post}
				open={showDialog}
				onOpenChange={() => setShowDialog(!showDialog)}
			/>
		</>
	);
}
