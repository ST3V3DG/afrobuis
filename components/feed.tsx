"use client"

import { PostComposer } from "./post-composer"
import { Post } from "./post"
import { ThemeToggle } from "./theme-toggle"

const mockPosts = [
  {
    id: 1,
    user: {
      name: "Sarah Johnson",
      username: "@sarahj",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    content:
      "Just launched my new startup focused on sustainable tech solutions! Excited to share this journey with everyone. #TechForGood #Sustainability",
    timestamp: "2h",
    likes: 24,
    reposts: 8,
    comments: 12,
    isLiked: false,
    isReposted: false,
  },
  {
    id: 2,
    user: {
      name: "Michael Chen",
      username: "@mchen",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    content:
      "Amazing conference today on AI and machine learning. The future is looking bright for African tech innovation! 🚀",
    timestamp: "4h",
    likes: 156,
    reposts: 43,
    comments: 28,
    isLiked: true,
    isReposted: false,
  },
  {
    id: 3,
    user: {
      name: "Amara Okafor",
      username: "@amarao",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    content:
      "Sharing some insights from my latest research on fintech adoption in emerging markets. The data is fascinating!",
    timestamp: "1d",
    likes: 89,
    reposts: 22,
    comments: 15,
    isLiked: false,
    isReposted: true,
  },
]

export function Feed() {
  const handlePost = (content: string) => {
    console.log("New post:", content)
    // Handle new post creation
  }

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
      <PostComposer onPost={handlePost} />

      {/* Posts */}
      <div className="divide-y divide-border">
        {mockPosts.map((post) => (
          <Post key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
