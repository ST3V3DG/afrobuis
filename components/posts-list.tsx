"use client"

import { useQuery } from "@tanstack/react-query"
import { Post } from "./post"
import type { Post as PostType } from "@/lib/types"
import Loader from "./loader"
import { AlertTriangle } from "lucide-react"
import { getPosts } from "@/server/post"

export default function PostsList() {

	const postQuery = useQuery({
		queryKey: ["posts"],
		queryFn: async () => await getPosts(),
		refetchOnWindowFocus: false,
	});

	if (postQuery.isLoading) {
		return <Loader size="md" />;
	}

	if (postQuery.isError) {
		return <div className="text-foreground/50 flex items-center justify-center h-1/2 gap-2"><AlertTriangle /><p>Unable to load posts. Please try again later.</p></div>;
	}
	
	if (postQuery.data?.data?.data?.data?.length === 0) {
	return <div className="text-foreground/50 flex items-center justify-center h-1/2 gap-2"><AlertTriangle /><p>No content available now. Please try later.</p></div>;
	}

  return (
    <div className="divide-y divide-border">
      {postQuery.data?.data?.data?.data?.map((post: PostType, index: number) => (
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
