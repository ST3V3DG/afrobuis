"use client";

import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Loader } from "./loader";

export function SubmitButton({
	children,
	...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
	const { pending } = useFormStatus();

	return (
		<Button
			type={props.type || "submit"}
			className={cn(
				"w-full bg-primary hover:bg-primary/90 text-primary-foreground cursor-pointer rounded-full disabled:cursor-not-allowed",
				props.className,
			)}
			disabled={pending}
		>
			{pending ? <Loader size="sm" /> : children}
		</Button>
	);
}
