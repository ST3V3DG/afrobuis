"use client"

import { Post } from "./post"

// Enhanced fake data with more realistic content
const fakePosts = [
  {
    id: "1",
    content:
      "Just launched my new side project! 🚀 It's a tool for developers to track their coding habits and productivity. Built with Next.js, TypeScript, and Tailwind CSS. Would love to get your feedback!",
    user: {
      name: "Alex Johnson",
      username: "@alexj",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    timestamp: "2h",
    likes: 42,
    comments: 18,
    reposts: 7,
    isLiked: true,
    isReposted: false,
  },
  {
    id: "2",
    content:
      "Beautiful sunset from my balcony today 🌅 Sometimes you need to pause and appreciate the simple moments in life. Hope everyone is having a great evening!",
    user: {
      name: "Sarah Chen",
      username: "@sarahc",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    timestamp: "4h",
    likes: 128,
    comments: 23,
    reposts: 15,
    isLiked: false,
    isReposted: true,
  },
  {
    id: "3",
    content:
      "Hot take: The best way to learn programming is by building projects, not just watching tutorials. Start small, make mistakes, and iterate. That's how you really grow as a developer.",
    user: {
      name: "Mike Rodriguez",
      username: "@mikero",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    timestamp: "6h",
    likes: 89,
    comments: 34,
    reposts: 22,
    isLiked: true,
    isReposted: false,
  },
  {
    id: "4",
    content:
      "Just finished reading 'Atomic Habits' by James Clear. Incredible book about how small changes compound over time. Highly recommend it to anyone looking to build better habits! 📚",
    user: {
      name: "Emma Davis",
      username: "@emmad",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    timestamp: "8h",
    likes: 67,
    comments: 12,
    reposts: 9,
    isLiked: false,
    isReposted: false,
  },
  {
    id: "5",
    content:
      "Working on a new design system for our team. The challenge is balancing consistency with flexibility. How do you approach design systems in your organization?",
    user: {
      name: "David Kim",
      username: "@davidk",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    timestamp: "12h",
    likes: 156,
    comments: 45,
    reposts: 31,
    isLiked: true,
    isReposted: true,
  },
]

export default function PostsList() {
  return (
    <div className="divide-y divide-border">
      {fakePosts.map((post, index) => (
        <div
          key={post.id}
          className="animate-in slide-in-from-top-2 duration-300"
          style={{ animationDelay: `${index * 100}ms` }}
        >
          <Post post={post} />
        </div>
      ))}
    </div>
  )
}
