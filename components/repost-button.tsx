"use client";

import { Repeat2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import type { RepostButtonProps } from "@/lib/types";
import { cn } from "@/lib/utils";

export function RepostButton({ post, count, className }: RepostButtonProps) {
	const [isReposted, setIsReposted] = useState<boolean | undefined>(
		post.isReposted,
	);
	// const [reposts, setReposts] = useState<Number>(post.numberReposts)

	const handleRepost = () => {
		setIsReposted(!isReposted);
		// setReposts(isReposted ? Number(reposts) - 1 : Number(reposts) + 1)
	};

	return (
		<Button
			variant="ghost"
			size="sm"
			onClick={handleRepost}
			className={cn(
				"text-muted-foreground hover:text-green-500 hover:bg-green-500/10 cursor-pointer p-4 rounded-lg",
				className,
			)}
		>
			<Repeat2 className="size-5 mr-0.5" />
			{/* <span>{String(reposts) ?? 0}</span> */}
		</Button>
	);
}
