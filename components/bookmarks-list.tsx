import { Bookmark } from "lucide-react";
import { PostItem } from "@/components/post-item";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Post as PostType } from "@/lib/types";

export function BookmarksList({
	bookmarkedPosts,
}: {
	bookmarkedPosts: PostType[];
}) {
	return (
		<div className="divide-y divide-border">
			{bookmarkedPosts.length > 0 ? (
				bookmarkedPosts.map((post) => (
					<PostItem key={post.id} post={post} />
				))
			) : (
				<div className="p-8 text-center">
					<Card>
						<CardHeader>
							<CardTitle className="flex items-center justify-center space-x-2">
								<Bookmark className="size-8 text-muted-foreground" />
								<span className="text-muted-foreground">
									No bookmarks yet
								</span>
							</CardTitle>
						</CardHeader>
						<CardContent>
							<p className="text-muted-foreground">
								Save posts for later by clicking the bookmark
								icon. They'll show up here.
							</p>
						</CardContent>
					</Card>
				</div>
			)}
		</div>
	);
}
