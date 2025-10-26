import { getPosts } from "@/server/post";
import { useQuery } from "@tanstack/react-query";
import { Post } from "./post";
import { type Post as PostType } from "@/lib/types";
import Loader from "./loader";
import { AlertTriangle } from "lucide-react";

export default function PostsList() {
  const postsQuery = useQuery({
    queryKey: ["posts"],
    queryFn: async () => getPosts(),
  });

  if (postsQuery.isLoading) {
    return <Loader />;
  }

  if (postsQuery.isError) {
    return <div className="text-secondary flex items-center justify-center gap-2"><AlertTriangle /><p>Error: {postsQuery.error.message}</p></div>;
  }

  if (!postsQuery.data?.data?.data?.data || postsQuery.data.data.data.data.length === 0) {
    return (
      <div className="text-secondary flex items-center justify-center gap-2">
        <AlertTriangle />
        <p>No post available.</p>
      </div>
    );
  }
  return (
    <div className="divide-y divide-border">
      {postsQuery.data.data.data.data.map((post: PostType) => (
        <Post key={post.id} post={post} />
      ))}
    </div>
  );
}
