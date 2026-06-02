import { AlertTriangle } from "lucide-react";
import { Loader } from "@/components/loader";
import { MarketplacePostItem } from "@/components/marketplace-post-item";
import type { Post } from "@/lib/types";

export function MarketplacePostsList({
	posts,
	isPending,
	isFetching,
	error,
}: {
	posts: Post[] | undefined;
	isPending: boolean;
	isFetching: boolean;
	error: Error | null;
}) {
	if (isPending) {
		return (
			<div className="flex items-center justify-center h-[calc(100%-5rem)]">
				<Loader size="md" />
			</div>
		);
	}

	if (error) {
		return (
			<div className="text-foreground/50 flex items-center justify-center h-[calc(100%-5rem)] gap-2">
				<AlertTriangle />
				<p>Failed to load posts.</p>
			</div>
		);
	}

	if (!posts || posts.length === 0) {
		return (
			<div className="text-foreground/50 flex items-center justify-center h-[calc(100%-5rem)] gap-2">
				<AlertTriangle />
				<p>No posts available.</p>
			</div>
		);
	}

	return (
		<div className="relative">
      {isFetching ? (
        <div className="h-[calc(100vh-4rem)] flex place-content-center">
          <Loader />
        </div>
      ) :
        <div className="grid grid-cols-2 justify-evenly py-4 px-2 gap-2">
          {posts.map((post, index) => (
            <div
              key={post.id}
              className="animate-in slide-in-from-top-2 duration-300"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <MarketplacePostItem post={post} />
            </div>
          ))}
        </div>
      }
		</div>
	);
}
