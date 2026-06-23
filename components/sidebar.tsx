"use client";

import {
	Bell,
	Briefcase,
	// Bookmark,
	Megaphone,
	// Mail,
	MoreHorizontal,
	// Searfch,
	Send,
	ShoppingBag,
	User,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogoutButton } from "@/components/logout-button";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { UserAvatar } from "@/components/user-avatar";
import type { User as UserType } from "@/lib/types";

export function Sidebar({ user }: { user: UserType }) {
	const pathname = usePathname();

	const menuItems = [
		{ icon: Megaphone, label: "Announcements", href: "/" },
		{ icon: Briefcase, label: "Jobs", href: "/jobs" },
		{ icon: ShoppingBag, label: "Marketplace", href: "/marketplace" },
		// { icon: Search, label: "Explore", href: "/explore" },
		{ icon: Bell, label: "Notifications", href: "/notifications" },
		// { icon: Mail, label: "Messages", href: "/messages" },
		// { icon: Bookmark, label: "Bookmarks", href: "/bookmarks" },
		{ icon: User, label: "Profile", href: `/users/${user?.id}` },
		// { icon: MoreHorizontal, label: "More", href: "/more" },
	];
	return (
		<div className="h-full px-4">
			<div className="h-full p-4 flex flex-col bg-background rounded-lg">
				{/* Logo */}
				<div className="mb-8 w-44">
					<Image
						src={"/images/full-logo.png"}
						priority={true}
						alt={`${process.env.NEXT_PUBLIC_APP_NAME} logo`}
						width={400}
						height={200}
						// className="scale-70"
					/>{" "}
				</div>

				{/* Navigation */}
				<nav className="flex-1 flex flex-col gap-2">
					{menuItems.map((item) => (
						<Link key={item.label} href={item.href}>
							<Button
								variant="ghost"
								className={`w-full text-base justify-start font-bold cursor-pointer hover:bg-primary hover:text-primary-foreground rounded-full text-foreground h-10 ${
									pathname === item.href &&
									"bg-primary text-primary-foreground hover:bg-primary/80 dark:hover:bg-primary/80"
								}`}
							>
								<item.icon className="size-5 mr-2" />
								<span>{item.label}</span>
							</Button>
						</Link>
					))}
				</nav>

				{/* Post Button */}
				<Button className="bg-primary text-base hover:bg-primary/90 rounded-full py-3 font-bold mb-4 cursor-pointer text-primary-foreground flex items-center justify-center gap-2 h-10">
					<span>Post</span>
					<Send className="size-5" />
				</Button>

				{/* User Profile */}
				<div className="flex items-center gap-2 p-2 rounded-full hover:bg-primary cursor-pointer group">
					<UserAvatar user={user} />
					<Link
						href={`/users/${user?.id}`}
						className="line-clamp-1 overflow-hidden text-nowrap text-ellipsis"
					>
						<p className="font-semibold text-foreground group-hover:text-primary-foreground text-sm">
							{user?.name}
						</p>
						{/*<p className="text-muted-foreground text-xs group-hover:text-primary-foreground/80">
						@{user?.name}
					</p>*/}
					</Link>
					<div className="flex flex-1 items-center space-x-2">
						<ThemeToggle className="group-hover:text-white" />
						<DropdownMenu>
							<DropdownMenuTrigger className="cursor-pointer">
								<MoreHorizontal className="size-5 group-hover:text-primary-foreground" />
							</DropdownMenuTrigger>
							<DropdownMenuContent className="rounded-lg *:rounded-lg *:cursor-pointer space-y-1 flex flex-col">
								<DropdownMenuLabel asChild>
									<Link
										href={`/users/${user?.id}`}
										className="w-full mb-0"
									>
										My Profile
									</Link>
								</DropdownMenuLabel>
								<DropdownMenuSeparator />
								{/*<DropdownMenuItem>Settings</DropdownMenuItem>*/}
								<DropdownMenuItem asChild>
									<LogoutButton className="[&_button]:bg-transparent [&_button]:dark:bg-transparent [&_button]:text-destructive [&_button]:hover:text-white [&_svg]:stroke-destructive [&_svg]:hover:stroke-white" />
								</DropdownMenuItem>
							</DropdownMenuContent>
						</DropdownMenu>
					</div>
				</div>
			</div>
		</div>
	);
}
