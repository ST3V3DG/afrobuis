"use client"

import { PostComposer } from "./post-composer"
import { ThemeToggle } from "./theme-toggle"
import PostsList from "./posts-list";
import Image from "next/image";

export function Feed() {
  return (
    <div className="flex-1 border-x">
      {/* Header */}
      <div className="sticky w-full flex justify-between items-center z-1 top-0 bg-background/80 backdrop-blur-md border-b p-4">
        <h1 className="text-xl font-bold text-foreground hidden lg:block">
          Home
        </h1>
        <div className="lg:hidden w-36">
          <Image
            src={"/images/full-logo.png"}
            priority={true}
            alt={`${process.env.NEXT_PUBLIC_APP_NAME} logo`}
            width={500}
            height={100}
          />
        </div>        <ThemeToggle className="lg:hidden" />
      </div>

      {/* Post Composer */}
      <PostComposer />

      {/* Posts */}
      <PostsList />
    </div>
  );
}
