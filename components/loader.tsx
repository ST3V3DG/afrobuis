import { cn } from "@/lib/utils";

type LoaderProps = {
	size?: "sm" | "md" | "lg" | "xl";
	variant?: "light" | "dark";
	className?: string;
};

const sizeMap = {
	sm: "size-4",
	md: "size-8",
	lg: "size-16",
	xl: "size-24",
};

export function Loader({
	size = "lg",
	variant = "light",
	className,
}: LoaderProps) {
	return (
		<div className="flex size-full items-center justify-center min-w-4">
			<div
				className={cn(
					"animate-spin rounded-full border-4 border-white border-t-transparent dark:border-t-transparent",
					sizeMap[size],
					variant === "dark" && "border-primary border-t-transparent",
					className,
				)}
			/>
		</div>
	);
}
