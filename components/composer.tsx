"use client";

import { ImageIcon, MapPin, Paperclip, Send, Smile } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/hooks/use-auth";
import { cn } from "@/lib/utils";
import { LocationButton } from "@/components/location-button";

export function Composer({
	placeholder = "What are your thoughts?",
	onSubmit,
	onCancel,
	autoFocus = false,
	className,
	inputId,
	labelId,
	isReply = false,
	post_type
}: {
	placeholder?: string;
	onSubmit: (content: string, location: string | undefined, post_type?: string) => void;
	onCancel?: () => void;
	autoFocus?: boolean;
	className?: string;
	inputId?: string;
	labelId?: string;
	isReply?: boolean;
	post_type?: string
}) {
	const [content, setContent] = useState<string>("");
	const [location, setLocation] = useState<string>("");
	const [isFocused, setIsFocused] = useState<boolean>(autoFocus);
	const textareaRef = useRef<HTMLTextAreaElement>(null);
	const { user } = useAuth();

	useEffect(() => {
		if (autoFocus && textareaRef.current) {
			textareaRef.current.focus();
		}
	}, [autoFocus]);

	const handleSubmit = () => {
		if (!content.trim()) return;
		onSubmit(content, location, post_type);
		setContent("");
		setIsFocused(false);
	};

	const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
		if (event.key === "Enter" && (event.metaKey || event.ctrlKey)) {
			event.preventDefault();
			handleSubmit();
		} else if (event.key === "Escape" && onCancel) {
			event.preventDefault();
			onCancel();
		}
	};

	const uniqueId =
		inputId || `comment-input-${Math.random().toString(36).slice(2, 9)}`;
	const uniqueLabelId =
		labelId || `comment-label-${Math.random().toString(36).slice(2, 9)}`;

	return (
		<div
			className={cn(
				"relative rounded-xs bg-background/50 backdrop-blur-sm transition-all duration-200",
				isFocused &&
					"border-primary/50 ring-2 ring-primary/5 shadow-lg",
				className,
			)}
			role="form"
			aria-label="Comment input"
		>
			<div className="p-4">
				<div className="flex gap-4">
					<Avatar
						className="size-8 border border-border/50"
						aria-hidden="true"
					>
						<AvatarImage
							src={user?.profile_photo_path}
							alt={user?.name}
						/>
						<AvatarFallback className="bg-primary/10 text-primary font-semibold uppercase">
							{user?.name
								?.split(" ")
								.map((chunk) => chunk[0])
								.join("")}
						</AvatarFallback>
					</Avatar>
					<div className="flex-1">
						<label
							htmlFor={uniqueId}
							id={uniqueLabelId}
							className="sr-only"
						>
							{placeholder}
						</label>
						<Textarea
							id={uniqueId}
							ref={textareaRef}
							placeholder={placeholder}
							value={content}
							onChange={(event) => setContent(event.target.value)}
							onFocus={() => setIsFocused(true)}
							onKeyDown={handleKeyDown}
							autoFocus={autoFocus}
							aria-label={placeholder}
							aria-describedby={uniqueLabelId}
							className="min-h-[60px] border-none bg-transparent p-1 resize-none focus-visible:ring-0 placeholder:text-muted-foreground/70 text-md"
						/>
					</div>
				</div>
			</div>

			{/* Toolbar */}
			<div
				className="flex items-center justify-between px-4 py-2 border-t border-border/30 bg-muted/5 rounded-b-xs"
				role="toolbar"
				aria-label="Comment formatting options"
			>
				<div
					className="flex items-center gap-1"
					role="group"
					aria-label="Attachments"
				>
					<Button
						variant="ghost"
						size="sm"
						type="button"
						className="text-muted-foreground hover:text-foreground cursor-pointer rounded-xs"
						aria-label="Add image"
						title="Add image"
					>
						<ImageIcon className="size-5" aria-hidden="true" />
					</Button>
					<Button
						variant="ghost"
						size="sm"
						type="button"
						className="text-muted-foreground hover:text-foreground cursor-pointer rounded-xs"
						aria-label="Attach file"
						title="Attach file"
					>
						<Paperclip className="size-5" aria-hidden="true" />
					</Button>
					<Button
						variant="ghost"
						size="sm"
						type="button"
						className="text-muted-foreground hover:text-foreground cursor-pointer rounded-xs"
						aria-label="Add emoji"
						title="Add emoji"
					>
						<Smile className="size-5" aria-hidden="true" />
					</Button>
					<LocationButton setLocation={setLocation} />
				</div>
				<div className="flex items-center gap-2">
					{onCancel && (
						<Button
							variant="ghost"
							size="sm"
							type="button"
							onClick={onCancel}
							className="text-xs h-8 rounded-xs"
							aria-label="Cancel reply"
						>
							Cancel
						</Button>
					)}
					<Button
						onClick={handleSubmit}
						disabled={!content.trim()}
						size="sm"
						type="submit"
						className="gap-1.5 transition-all h-8 rounded-xs text-xs cursor-pointer"
						aria-label={isReply ? "Submit reply" : "Submit comment"}
					>
						{isReply ? "Reply" : "Post"}
						<Send className="size-3.5" aria-hidden="true" />
					</Button>
				</div>
			</div>
		</div>
	);
}
