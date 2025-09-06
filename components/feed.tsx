"use client"

import { useState } from "react"
import { PostComposer } from "@/components/post-composer"
import { ThemeToggle } from "@/components/theme-toggle"
import { Post } from "@/components/post"

const mockPosts = [
  {
    id: "1",
    user: {
      name: "Sarah Chen",
      username: "sarahchen",
      avatar: "/placeholder.svg?height=40&width=40"
    },
    content: "Just shipped a new feature! The feeling of seeing your code come to life never gets old. 🚀 #coding #webdev",
    timestamp: "2h",
    likes: 24,
    reposts: 5,
    comments: 8,
    isLiked: false,
    isReposted: false
  },
  {
    id: "2",
    user: {
      name: "Alex Rodriguez",
      username: "alexdev",
      avatar: "/placeholder.svg?height=40&width=40"
    },
    content: "Hot take: The best way to learn programming is by building projects you're passionate about. Theory is important, but nothing beats hands-on experience.",
    timestamp: "4h",
    likes: 156,
    reposts: 23,
    comments: 45,
    isLiked: true,
    isReposted: false
  },
  {
    id: "3",
    user: {
      name: "Maya Patel",
      username: "mayaui",
      avatar: "/placeholder.svg?height=40&width=40"
    },
    content: "Working on some new UI designs. The intersection of aesthetics and functionality is where the magic happens ✨",
    timestamp: "6h",
    likes: 89,
    reposts: 12,
    comments: 19,
    isLiked: false,
    isReposted: true
  }
]

export function Feed() {
  const [ posts, setPosts ] = useState( mockPosts )

  const handleNewPost = ( content: string ) => {
    const newPost = {
      id: Date.now().toString(),
      user: {
        name: "John Doe",
        username: "johndoe",
        avatar: "/placeholder.svg?height=40&width=40"
      },
      content,
      timestamp: "now",
      likes: 0,
      reposts: 0,
      comments: 0,
      isLiked: false,
      isReposted: false
    }
    setPosts( [ newPost, ...posts ] )
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="sticky top-0 z-999 bg-black/80 backdrop-blur-md border-b border-gray-800 p-4 flex items-center justify-between flex-nowrap w-full">
        <h1 className="text-xl font-bold hidden lg:block">Home</h1>
        <div>
          <span className="font-bold text-2xl text-blue-600 lg:hidden">
            AfroBuiss
          </span>
          <ThemeToggle />
        </div>
      </div>

      {/* Post Composer */}
      <PostComposer onPost={handleNewPost} />

      {/* Posts */}
      <div>
        {posts.map((post) => (
          <Post key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
