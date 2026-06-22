"use client";

import { Heart } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import type { LikeButtonProps } from "@/lib/types";
import { cn } from "@/lib/utils";

export function LikeButton({ post, className }: LikeButtonProps) {
	const [isLiked, setIsLiked] = useState(post.isLiked);
	// const [likes, setLikes] = useState(post.likes)

	const handleLike = () => {
		setIsLiked(!isLiked);
		// setLikes(isLiked ? likes - 1 : likes + 1)
	};

	return (
		<Button
			variant="ghost"
			size="sm"
			onClick={handleLike}
			className={cn(
				"text-muted-foreground hover:text-red-500 hover:bg-red-500/10 cursor-pointer p-4 rounded-lg",
				className,
			)}
			// aria-label={
			//   isLiked
			//     ? `Unlike comment (${likesCount} likes)`
			//     : `Like comment (${likesCount} likes)`
			// }
			aria-pressed={isLiked}
		>
			<Heart
				className={`size-5 mr-0.5 ${isLiked ? "fill-current" : ""}`}
			/>
			{/* <span>{likes}</span> */}
		</Button>
	);
}
