import { Bookmark } from "lucide-react";
import { Post } from "@/components/post"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { Post as PostType } from "@/lib/types";

export default function BookmarksList({bookmarkedPosts}: {bookmarkedPosts: PostType[]}) {  
  return (
    <div className="divide-y divide-border">
      {bookmarkedPosts.length > 0 ? (
        bookmarkedPosts.map((post) => <Post key={post.id} post={post} />)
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
                Save posts for later by clicking the bookmark icon.
                They'll show up here.
              </p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}