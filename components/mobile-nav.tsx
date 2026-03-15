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
			href: "/users/" + user_id,
			key: "profile",
		},
	];

	return (
		<>
			<div className="h-18"></div>
			<div className="fixed bottom-0 left-0 right-0 bg-background border-t">
				<div className="flex justify-around py-2">
					{navItems.map((item) => (
						<Link key={item.key} href={item.href}>
							<Button
								variant="ghost"
								size="sm"
								className={`flex flex-col items-center space-y-1 cursor-pointer rounded-xs h-auto py-2 px-3 ${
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
		</>
	);
}
