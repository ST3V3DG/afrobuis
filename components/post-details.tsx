import Image from "next/image";
import { Header } from "@/components/header";
import type { Post } from "@/lib/types";
import { Button } from "./ui/button";

export function PostDetails({ post }: { post: Post }) {
	return (
		<div className="col-span-full lg:col-span-2 lg:col-start-2 lg:col-end-4 border-x overflow-hidden row-start-1 grid lg:block max-lg:grid-rows-[auto_1fr_auto]">
			{/* Header */}
			<Header title={post.title ?? "Post details"} />

			{/* Content */}
			<div>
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
			</div>

			<Button className="rounded-xs h-12">Contact</Button>
		</div>
	);
}
