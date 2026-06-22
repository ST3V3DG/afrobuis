import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import type { User } from "@/lib/types";
import { cn } from "@/lib/utils";

export function UserAvatar({
	user,
	className,
}: {
	user: User;
	className?: string;
}) {
	return (
		<Avatar
			className={cn("size-10 border border-border/50", className)}
			aria-hidden="true"
		>
			<AvatarImage src={user?.profile_photo_path} alt={user?.name} />
			<AvatarFallback className="bg-primary/10 text-primary font-semibold uppercase">
				{user?.name
					?.split(" ")
					.map((chunk) => chunk[0])
					.join("")}
			</AvatarFallback>
		</Avatar>
	);
}
