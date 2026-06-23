"use client";

import { MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { CommentButtonProps } from "@/lib/types";
import { cn } from "@/lib/utils";

export function CommentButton({ count, className }: CommentButtonProps) {
	return (
		<Button
			variant="ghost"
			size="sm"
			className={cn(
				"text-muted-foreground hover:text-primary hover:bg-primary/10 cursor-pointer p-4 rounded-full h-10",
				className,
			)}
		>
			<MessageCircle className="size-5 mr-px" />
			{count > 0 && (
				<span className="text-xs font-medium">{count ?? 0}</span>
			)}
		</Button>
	);
}
