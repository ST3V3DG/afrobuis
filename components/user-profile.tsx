import {
	Calendar,
	// LinkIcon,
	MapPin,
} from "lucide-react";
import { LogoutButton } from "@/components/logout-button";
import { ProfileEditButton } from "@/components/profile-edit-button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardHeader } from "@/components/ui/card";
import type { User } from "@/lib/types";
import { getUserPosts } from "@/server/user";
import { Skeleton } from "./ui/skeleton";

export async function UserProfile({ user }: { user: User }) {
	const userPosts = await getUserPosts({ user_id: user.id });

	return (
		<div className="space-y-4">
			{/* Cover Photo */}
			<div className="h-48 bg-gradient-to-r from-primary/20 to-primary/40 rounded-xs"></div>

			{/* Profile Info */}
			<Card className="relative -mt-16 rounded-xs">
				<CardHeader className="pb-2">
					<div className="flex justify-between items-start">
						<Avatar className="size-24 border-4 border-background">
							<AvatarImage
								src={user.profile_photo_path}
								alt={user.name}
							/>
							<AvatarFallback className="bg-primary/10 text-primary font-semibold uppercase text-xl">
								{user.name
									?.split(" ")
									.map((chunk) => chunk[0])
									.join("")}
							</AvatarFallback>
						</Avatar>
						<ProfileEditButton user={user} />
					</div>

					<div className="flex items-end justify-between">
						<div className="space-y-2">
							<div>
								<h1 className="text-2xl font-bold text-foreground">
									{user.name}
								</h1>
								<p className="text-muted-foreground">
									{user.name}
								</p>
							</div>

							<p className="text-foreground">{user.bio}</p>

							<div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
								<div className="flex items-center space-x-1">
									<MapPin className="size-4" />
									<span>{user.adresse}</span>
								</div>
								{/*<div className="flex items-center space-x-1">
								<LinkIcon className="size-4" />
								<span className="text-primary hover:underline cursor-pointer">
									{user.website}
								</span>
							</div>*/}
								<div className="flex items-center space-x-1">
									<Calendar className="size-4" />
									<span>
										Joined {user.created_at.slice(0, 10)}
									</span>
								</div>
							</div>

							<div className="flex space-x-6 text-sm">
								{/*<div>
								<span className="font-bold text-foreground">
									{user.following}
								</span>
								<span className="text-muted-foreground ml-1">Following</span>
							</div>
							<div>
								<span className="font-bold text-foreground">
									{user.followers}
								</span>
								<span className="text-muted-foreground ml-1">Followers</span>
							</div>*/}
								<div>
									<span className="font-bold text-foreground">
										{userPosts ? userPosts.length : 0}
									</span>
									<span className="text-muted-foreground ml-1">
										Posts
									</span>
								</div>
							</div>
						</div>
						<LogoutButton className="lg:hidden" />
					</div>
				</CardHeader>
			</Card>
		</div>
	);
}

export function UserProfileSkeleton() {
	return (
		<div className="space-y-4">
			{/* Cover Photo */}
			<div className="h-48 bg-gradient-to-r from-primary/20 to-primary/40 rounded-xs"></div>

			{/* Profile Info */}
			<Card className="relative -mt-16 rounded-xs">
				<CardHeader className="pb-2">
					<div className="flex justify-between items-start">
						<Avatar className="size-24 border-4 border-background">
							<Skeleton className="size-full" />
						</Avatar>
						<Skeleton className="h-9 w-23 rounded-xs" />
					</div>

					<div className="space-y-2">
						<div>
							<Skeleton className="h-6 w-32 rounded-xs" />
							<Skeleton className="h-4 w-28 mt-2 rounded-xs" />
						</div>

						<div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
							<div className="flex items-center space-x-1">
								<MapPin className="size-4" />
								<Skeleton className="h-4 w-24 mt-2 rounded-xs" />
							</div>
							<div className="flex items-center space-x-1">
								<Calendar className="size-4" />
								<Skeleton className="h-4 w-24 mt-2 rounded-xs" />
							</div>
						</div>

						<div className="flex space-x-6 text-sm">
							<Skeleton className="h-4 w-20 mt-2 rounded-xs" />
						</div>
					</div>
				</CardHeader>
			</Card>
		</div>
	);
}
