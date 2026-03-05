"use client";

import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function SubmitButton({
	children,
	...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
	const { pending } = useFormStatus();

	return (
		<Button
			type={props.type || "submit"}
			className={cn(
				"w-full bg-primary hover:bg-primary/90 text-primary-foreground cursor-pointer rounded-xs disabled:cursor-not-allowed",
				props.className,
			)}
			disabled={pending}
		>
			{children}
		</Button>
	);
}
