"use client"

import { PostComposer } from "./post-composer"
import { ThemeToggle } from "./theme-toggle"
import PostsList from "./posts-list";

export function Feed() {
  return (
    <div className="flex-1 border-x">
      {/* Header */}
      <div className="sticky w-full flex justify-between z-1 top-0 bg-background/80 backdrop-blur-md border-b p-4">
        <h1 className="text-xl font-bold text-foreground hidden lg:block">
          Home
        </h1>
        <span className="text-xl font-bold text-primary lg:hidden">
          {process.env.NEXT_PUBLIC_APP_NAME}
        </span>
        <ThemeToggle className="lg:hidden" />
      </div>

      {/* Post Composer */}
      <PostComposer />

      {/* Posts */}
      <PostsList />
    </div>
  );
}
