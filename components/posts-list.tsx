"use client"

import { useQuery } from "@tanstack/react-query"
import { Post } from "./post"
import type { Post as PostType } from "@/lib/types"
import Loader from "./loader"
import { AlertTriangle } from "lucide-react"
import { getPosts } from "@/server/post"

export default function PostsList() {

	const postsQuery = useQuery({
		queryKey: ["posts"],
		queryFn: async () => getPosts(),
		refetchOnWindowFocus: false,
	});

	if (postsQuery.isLoading) {
		return <Loader size="md" />;
	}

	if (postsQuery.isError) {
	console.log(postsQuery.error.message);
		return <div className="text-foreground/50 flex items-center justify-center h-1/2 gap-2"><AlertTriangle /><p>Unable to load posts. Please try again later.</p></div>;
	}
	
	if (postsQuery.data?.data?.data?.data?.length === 0) {
	return <div className="text-foreground/50 flex items-center justify-center h-1/2 gap-2"><AlertTriangle /><p>No content available now. Please try later.</p></div>;
	}

  return (
    <div className="divide-y divide-border">
      {postsQuery.data?.data?.data?.data?.map((post: PostType, index: number) => (
        <div
          key={post.id}
          className="animate-in slide-in-from-top-2 duration-300"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <Post post={post} />
        </div>
      ))}
    </div>
  );
}
