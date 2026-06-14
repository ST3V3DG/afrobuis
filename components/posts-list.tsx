import { AlertTriangle } from "lucide-react";
import { Loader } from "@/components/loader";
import { PostItem } from "@/components/post-item";
import type { Post } from "@/lib/types";

export function PostsList({
  posts,
  isLoading,
  error,
}: {
  posts: Post[] | undefined;
  isLoading: boolean;
  error: Error | null;
}) {
  if (isLoading) {
    return (
      <div className="h-full flex place-content-center">
        <Loader />
      </div>
    );
  }

  if (error) {
    return (
      <div className="h-full text-foreground/50 flex place-content-center gap-2">
        <AlertTriangle />
        <p>Failed to load posts.</p>
      </div>
    );
  }

  if (!posts || posts.length === 0) {
    return (
      <div className="h-full text-foreground/50 flex items-center justify-center gap-2">
        <AlertTriangle />
        <p>No posts available.</p>
      </div>
    );
  }

  return (
    <div className="divide-y divide-border overflow-x-hidden overflow-y-scroll">
      {posts.map((post, index) => (
        <div
          key={post.id}
          className="animate-in slide-in-from-top-2 duration-300"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <PostItem post={post} />
        </div>
      ))}
    </div>
  );
}
