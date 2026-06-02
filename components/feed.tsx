"use client";

import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Composer } from "@/components/composer";
import { Header } from "@/components/header";
import { PostsList } from "@/components/posts-list";
import { SearchBar } from "@/components/search-bar";
import type { Post, PostType, User } from "@/lib/types";
import { getPosts } from "@/server/post";

export function Feed({
  post_type = "annonce_globale",
  title = "Announcements",
  initialPosts,
  user,
}: {
  post_type?: PostType;
  title?: string;
  initialPosts: Post[];
  user: User;
}) {
  const [debouncedSearch, setDebouncedSearch] = useState("");

  const {
    data: posts,
    isPending,
    isFetching,
    error,
  } = useQuery({
    queryKey: ["posts", post_type, debouncedSearch],
    queryFn: () => getPosts(post_type, debouncedSearch),
    initialData: debouncedSearch === "" ? initialPosts : undefined,
    placeholderData: (prev) => prev,
  });

  return (
    <div className="col-span-full lg:col-span-2 lg:col-start-2 lg:col-end-4 border-x overflow-x-hidden overflow-y-scroll h-screen row-start-1">
      {/* Header */}
      <Header title={title}>
        <div className="w-full">
          <SearchBar
            onSearch={setDebouncedSearch}
            placeholder={`Search ${title.toLowerCase()}...`}
          />
        </div>
      </Header>

      {/* Post Composer */}
      <div className="border-b bg-card">
        <Composer
          className="[&_textarea]:min-h-[120px]"
          action="add_post"
          placeholder="Want to post something?"
          post_type={post_type}
          user={user}
        />
      </div>

      {/* Posts */}
      <PostsList
        posts={posts}
        isPending={isPending}
        isFetching={isFetching}
        error={error}
      />
    </div>
  );
}
