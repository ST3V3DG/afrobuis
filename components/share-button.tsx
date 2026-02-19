import { Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ShareButton({ className }: { className?: string }) {
	return (
		<Button
			variant="ghost"
			size="sm"
			className={cn(
				"text-muted-foreground hover:text-sky-600 hover:bg-sky-600/10 cursor-pointer p-4 rounded-xs",
				className,
			)}
		>
			<Share2 className="size-5 mr-0.5" />
		</Button>
	);
}
