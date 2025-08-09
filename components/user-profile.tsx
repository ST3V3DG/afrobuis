import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Calendar, MapPin, LinkIcon, ArrowLeft } from 'lucide-react'
import { Post } from "@/components/post"
import Link from "next/link"

const userPosts = [
  {
    id: "1",
    user: {
      name: "John Doe",
      username: "johndoe",
      avatar: "/placeholder.svg?height=40&width=40"
    },
    content: "Building something amazing with Next.js and TypeScript. The developer experience is incredible! 🚀",
    timestamp: "3h",
    likes: 42,
    reposts: 8,
    comments: 12,
    isLiked: false,
    isReposted: false
  },
  {
    id: "2",
    user: {
      name: "John Doe",
      username: "johndoe",
      avatar: "/placeholder.svg?height=40&width=40"
    },
    content: "Just finished reading about the latest React patterns. Always learning, always growing. What's your favorite React pattern?",
    timestamp: "1d",
    likes: 28,
    reposts: 5,
    comments: 15,
    isLiked: true,
    isReposted: false
  }
]

export function UserProfile() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <div className="sticky top-0 z-999 bg-black/80 backdrop-blur-md border-b border-gray-800 p-4">
        <div className="flex items-center space-x-4">
          <Link href="/">
            <Button variant="ghost" size="sm" className="cursor-pointer">
              <ArrowLeft className="size-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-xl font-bold">John Doe</h1>
            <p className="text-gray-500 text-sm">1,234 posts</p>
          </div>
        </div>
      </div>

      {/* Cover Photo */}
      <div className="h-48 bg-gradient-to-r from-blue-600 to-purple-600"></div>

      {/* Profile Info */}
      <div className="px-4 pb-4">
        <div className="flex justify-between items-start -mt-16 mb-4">
          <Avatar className="w-32 h-32 border-4 border-black">
            <AvatarImage src="/placeholder.svg?height=128&width=128" />
            <AvatarFallback className="text-2xl">JD</AvatarFallback>
          </Avatar>
          <Button
            variant="outline"
            className="mt-12 bg-blue-600 border-0 cursor-pointer"
          >
            Edit profile
          </Button>
        </div>

        <div className="space-y-3">
          <div>
            <h1 className="text-2xl font-bold">John Doe</h1>
            <p className="text-gray-500">@johndoe</p>
          </div>

          <p className="text-white">
            Full-stack developer passionate about creating amazing user
            experiences. Building the future, one line of code at a time.
          </p>

          <div className="flex flex-wrap gap-4 text-gray-500 text-sm">
            <div className="flex items-center space-x-1">
              <MapPin className="w-4 h-4" />
              <span>San Francisco, CA</span>
            </div>
            <div className="flex items-center space-x-1">
              <LinkIcon className="w-4 h-4" />
              <span className="text-blue-500">johndoe.dev</span>
            </div>
            <div className="flex items-center space-x-1">
              <Calendar className="w-4 h-4" />
              <span>Joined March 2020</span>
            </div>
          </div>

          <div className="flex space-x-6 text-sm">
            <div>
              <span className="font-bold text-white">1,234</span>
              <span className="text-gray-500 ml-1">Following</span>
            </div>
            <div>
              <span className="font-bold text-white">5,678</span>
              <span className="text-gray-500 ml-1">Followers</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-800">
        <div className="flex">
          <Button
            variant="ghost"
            className="flex-1 py-4 border-b-2 border-blue-500 text-blue-500 cursor-pointer"
          >
            Posts
          </Button>
          <Button
            variant="ghost"
            className="flex-1 py-4 text-gray-500 cursor-pointer"
          >
            Replies
          </Button>
          <Button
            variant="ghost"
            className="flex-1 py-4 text-gray-500 cursor-pointer"
          >
            Media
          </Button>
          <Button
            variant="ghost"
            className="flex-1 py-4 text-gray-500 cursor-pointer"
          >
            Likes
          </Button>
        </div>
      </div>

      {/* Posts */}
      <div>
        {userPosts.map((post) => (
          <Post key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
