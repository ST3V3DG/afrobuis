"use client"

import { useQuery } from "@tanstack/react-query"
import { Post } from "./post"
import { getAnnouncements } from "@/server/announcements"
import { type Post as PostType } from "@/lib/types"
import Loader from "./loader"
import { apiClient } from "@/lib/axios"

export default function PostsList() {

	const postQuery = useQuery({
		queryKey: ["posts"],
		queryFn: async () => {
		  const response = await apiClient.get("/v1/annonces");
		  return response.data;
		},
		refetchOnWindowFocus: false,
	});

	if (postQuery.isLoading) {
		return <Loader />;
	}

	if (postQuery.isError) {
		return <div>Error: {postQuery.error.message}</div>;
	}

  return (
    <div className="divide-y divide-border">
      {postQuery.data?.data.data.data.map((post: PostType, index: number) => (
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
