import {
	// Bell,
	Briefcase,
	// Mail,
	Megaphone,
	// Search,
	ShoppingBag,
	User,
} from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

type MobileNavProps = {
	activeLink?: string;
	user_id: number;
};

export function MobileNav({
	activeLink = "announcements",
	user_id,
}: MobileNavProps) {
	const navItems = [
		{
			icon: Megaphone,
			label: "Announcements",
			href: "/",
			key: "announcements",
		},
		{ icon: Briefcase, label: "Jobs", href: "/jobs", key: "jobs" },
		{
			icon: ShoppingBag,
			label: "Marketplace",
			href: "/marketplace",
			key: "marketplace",
		},
		// { icon: Search, label: "Explore", href: "/explore", key: "explore" },
		// {
		// 	icon: Bell,
		// 	label: "Notifications",
		// 	href: "/notifications",
		// 	key: "notifications",
		// },
		// { icon: Mail, label: "Messages", href: "/messages", key: "messages" },
		{
			icon: User,
			label: "Profile",
			href: `/users/${user_id}`,
			key: "profile",
		},
	];

	return (
		<div className="bg-background border-t rounded-t-xl">
			<div className="grid grid-cols-4 p-2">
				{navItems.map((item) => (
					<Link key={item.key} href={item.href}>
						<Button
							variant="ghost"
							size="sm"
							className={`flex flex-col items-center space-y-1 cursor-pointer rounded-lg w-full h-auto py-2 px-3 ${
								activeLink === item.key
									? "text-primary"
									: "text-muted-foreground"
							}`}
						>
							<item.icon className="size-5" />
							<span className="text-xs">{item.label}</span>
						</Button>
					</Link>
				))}
			</div>
		</div>
	);
}
