import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Search } from 'lucide-react'

const trendingTopics = [
  { topic: "#WebDevelopment", posts: "125K posts" },
  { topic: "#AI", posts: "89K posts" },
  { topic: "#JavaScript", posts: "67K posts" },
  { topic: "#React", posts: "45K posts" },
  { topic: "#NextJS", posts: "23K posts" }
]

const suggestedUsers = [
  {
    name: "Emma Wilson",
    username: "emmawilson",
    avatar: "/placeholder.svg?height=40&width=40",
    isFollowing: false
  },
  {
    name: "David Kim",
    username: "davidkim",
    avatar: "/placeholder.svg?height=40&width=40",
    isFollowing: false
  },
  {
    name: "Lisa Zhang",
    username: "lisazhang",
    avatar: "/placeholder.svg?height=40&width=40",
    isFollowing: true
  }
]

export function RightPanel() {
  return (
    <div className="sticky top-0 h-full p-4 space-y-6">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 size-5" />
        <Input 
          placeholder="Search" 
          className="bg-gray-900 border-gray-700 pl-12 rounded"
        />
      </div>

      {/* Trending */}
      <div className="bg-blue-800 rounded p-4">
        <h2 className="text-xl font-bold mb-4">What's happening</h2>
        <div className="space-y-3">
          {trendingTopics.map((trend, index) => (
            <div key={index} className="hover:bg-white group p-2 rounded w-full cursor-pointer">
              <p className="font-semibold group-hover:text-blue-600">{trend.topic}</p>
              <p className="text-gray-400 text-sm">{trend.posts}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Who to follow */}
      <div className="bg-blue-800 rounded p-4">
        <h2 className="text-xl font-bold mb-4">Who to follow</h2>
        <div className="space-y-4">
          {suggestedUsers.map((user, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Avatar>
                  <AvatarImage src={user.avatar || "/placeholder.svg"} />
                  <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold">{user.name}</p>
                  <p className="text-gray-400 text-sm">@{user.username}</p>
                </div>
              </div>
              <Button 
                variant={user.isFollowing ? "default" : "secondary"}
                size="sm"
                className={"text-black cursor-pointer font-bold rounded " + user.isFollowing ? "border-gray-600" : "hover:bg-gray-200"}
              >
                {user.isFollowing ? "Following" : "Follow"}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
