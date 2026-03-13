"use client";

import { Composer } from "@/components/composer";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import type { Post, User } from "@/lib/types";
import { PostItem } from "./post-item";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import { Loader } from "./loader";
import { useAuthStore } from "@/state/user-store";
import { useAuth } from "@/hooks/use-auth";

const CommentsList = dynamic(
	() =>
		import("@/components/comments-list").then(
			(module) => module.CommentsList,
		),
	{
		ssr: false,
	},
);

export function CommentDialog({
	post,
	open,
	onOpenChange,
}: {
	post: Post;
	open: boolean;
	onOpenChange: () => void;
}) {
  const user = useAuth();
	return (
		<Dialog open={open} onOpenChange={onOpenChange}>
			<DialogContent
				className="max-w-2xl overflow-y-scroll rounded-xs no-scrollbar max-h-[90vh] p-0 gap-0"
				aria-describedby="Comments dialog"
			>
				<DialogHeader className="p-6 pb-0">
					<DialogTitle className="sr-only">Post Comments</DialogTitle>
				</DialogHeader>

				<div className="flex flex-col h-full rounded-xs">
					{/* Original Post */}
					<PostItem post={post} shouldHandlePostClick={false} />

					<Separator />

					{/* Enhanced Comment Input */}
					<div className="p-4">
						<Composer
							className="[&_textarea]:text-sm border"
							action="add_comment"
							placeholder="Post your reply"
							isReply={true}
							post_id={post.id}
							user={user as User}
						/>
					</div>

					<Separator />

					{/* Comments List */}
					<ScrollArea className="flex-1">
						<div className="divide-y divide-border py-2">
							<Suspense fallback={<Loader size="md" />}>
								<CommentsList post_id={post?.id} />
							</Suspense>
						</div>
					</ScrollArea>
				</div>
			</DialogContent>
		</Dialog>
	);
}
