"use client";

import {
	Briefcase,
	// Bell,
	// Bookmark,
	Megaphone,
	// Mail,
	MoreHorizontal,
	// Search,
	Send,
	ShoppingBag,
	User,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LogoutButton } from "@/components/logout-button";
import { ThemeToggle } from "@/components/theme-toggle";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { User as UserType } from "@/lib/types";

export function Sidebar({ user }: { user: UserType }) {
	const pathname = usePathname();

	const menuItems = [
		{ icon: Megaphone, label: "Announcements", href: "/" },
		{ icon: ShoppingBag, label: "Marketplace", href: "/marketplace" },
		{ icon: Briefcase, label: "Jobs", href: "/jobs" },
		// { icon: Search, label: "Explore", href: "/explore" },
		// { icon: Bell, label: "Notifications", href: "/notifications" },
		// { icon: Mail, label: "Messages", href: "/messages" },
		// { icon: Bookmark, label: "Bookmarks", href: "/bookmarks" },
		{ icon: User, label: "Profile", href: `/users/${user?.id}` },
		// { icon: MoreHorizontal, label: "More", href: "/more" },
	];

	return (
		<div className="sticky top-0 h-full p-4 flex flex-col bg-background">
			{/* Logo */}
			<div className="mb-8">
				<Image
					src={"/images/full-logo.png"}
					priority={true}
					alt={`${process.env.NEXT_PUBLIC_APP_NAME} logo`}
					width={400}
					height={200}
					className="scale-70"
				/>{" "}
			</div>

			{/* Navigation */}
			<nav className="flex-1 space-y-2">
				{menuItems.map((item) => (
					<Link key={item.label} href={item.href}>
						<Button
							variant="ghost"
							className={`w-full justify-start text-xl py-6 px-4 cursor-pointer hover:bg-primary hover:text-primary-foreground rounded-xs text-foreground ${
								pathname === item.href &&
								"bg-primary text-primary-foreground hover:bg-primary/80 dark:hover:bg-primary/80"
							}`}
						>
							<item.icon className="size-6 mr-4" />
							<span>{item.label}</span>
						</Button>
					</Link>
				))}
			</nav>

			{/* Post Button */}
			<Button className="bg-primary hover:bg-primary/90 rounded-xs py-3 text-lg font-bold mb-4 cursor-pointer text-primary-foreground flex items-center justify-center gap-2">
				<span>Post</span>
				<Send className="size-4" />
			</Button>

			{/* User Profile */}
			<div className="flex items-center space-x-3 p-3 rounded-xs hover:bg-primary cursor-pointer group">
				<Avatar>
					<AvatarImage
						src={user?.profile_photo_path}
						alt={user?.name}
					/>
					<AvatarFallback className="bg-primary/10 text-primary font-semibold uppercase group-hover:text-primary-foreground">
						{user?.name
							?.split(" ")
							.map((chunk) => chunk[0])
							.join("")}
					</AvatarFallback>
				</Avatar>
				<Link href={`/users/${user?.id}`} className="flex-1">
					<p className="font-semibold text-foreground group-hover:text-primary-foreground">
						{user?.name}
					</p>
					{/*<p className="text-muted-foreground text-xs group-hover:text-primary-foreground/80">
						@{user?.name}
					</p>*/}
				</Link>
				<div className="flex items-center space-x-2">
					<ThemeToggle className="group-hover:text-white" />
					<DropdownMenu>
						<DropdownMenuTrigger className="cursor-pointer">
							<MoreHorizontal className="size-5 group-hover:text-primary-foreground" />
						</DropdownMenuTrigger>
						<DropdownMenuContent className="rounded-xs *:rounded-xs *:cursor-pointer space-y-1 flex flex-col">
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
								<LogoutButton />
							</DropdownMenuItem>
						</DropdownMenuContent>
					</DropdownMenu>
				</div>
			</div>
		</div>
	);
}
