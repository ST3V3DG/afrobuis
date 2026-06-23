import { formatDistanceToNow } from "date-fns";
import Image from "next/image";
import Link from "next/link";
import { ContactButton } from "@/components/contact-button";
import { Header } from "@/components/header";
import { MobileNav } from "@/components/mobile-nav";
import { UserAvatar } from "@/components/user-avatar";
import type { Post, User } from "@/lib/types";

export function PostDetails({
	post,
	authUser,
}: {
	post: Post;
	authUser: User;
}) {
	return (
		<div className="col-span-full lg:col-span-2 lg:col-start-2 lg:col-end-4 border-x row-start-1 grid grid-rows-[auto_1fr_auto]">
			{/* Header */}
			<Header title={post.title ?? "Post details"} />

			{/* Content */}
			<div className="flex flex-col gap-10 px-4 overflow-y-scroll">
				<div className="flex flex-col gap-4">
					<div className="max-h-120 overflow-hidden">
						<Image
							src={
								post.images && post.images?.length > 0
									? `${process.env.NEXT_PUBLIC_API_BASE_URL}${post.images?.[0]?.path}`
									: `${process.env.NEXT_PUBLIC_BASE_URL}/images/favicon.png`
							}
							alt={`post ${post.id} image`}
							width={200}
							height={200}
							className="size-full object-cover"
						/>
					</div>
					<p className="text-lg font-bold px-4">
						{`${post.unit_price ?? 0} ${post.currency ?? "RUB"}`}
					</p>
					<p className="px-4">{post.content}</p>
				</div>

				<div className="px-4 flex flex-col gap-4">
					<h2 className="text-xl font-bold">User info</h2>
					<div className="flex flex-col gap-4">
						<div className="flex items-center gap-2">
							<UserAvatar className="size-10" user={post.user} />
							<p>
								<Link href={`/users/${post.user.id}`}>
									{post.user.name}
								</Link>
								<br />
								<span className="text-sm">
									{post.user?.created_at
										? `Since ${formatDistanceToNow(
												post.user.created_at,
												{
													addSuffix: true,
												},
											)}`
										: ""}
								</span>
							</p>
						</div>
						<div className="flex flex-col gap-2">
							<p>Email: {post.user.email}</p>
							<p>Phone Number: {post.user.phone}</p>
							<p>Address: {post.user.adresse}</p>
						</div>
					</div>
				</div>

				<ContactButton
          address={post.user.adresse}
          className="mb-4"
					email={post.user.email}
					phone={post.user.phone ?? ""}
				/>
			</div>

			{/* Mobile Navigation */}
			<div className="lg:hidden">
				<MobileNav activeLink={"marketplace"} user_id={authUser.id} />
			</div>
		</div>
	);
}
