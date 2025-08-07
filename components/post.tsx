"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Heart, MessageCircle, Repeat2, Share, MoreHorizontal } from 'lucide-react'

interface PostProps {
  post: {
    id: string
    user: {
      name: string
      username: string
      avatar: string
    }
    content: string
    timestamp: string
    likes: number
    reposts: number
    comments: number
    isLiked: boolean
    isReposted: boolean
  }
}

export function Post({ post }: PostProps) {
  const [isLiked, setIsLiked] = useState(post.isLiked)
  const [isReposted, setIsReposted] = useState(post.isReposted)
  const [likes, setLikes] = useState(post.likes)
  const [reposts, setReposts] = useState(post.reposts)

  const handleLike = () => {
    setIsLiked(!isLiked)
    setLikes(isLiked ? likes - 1 : likes + 1)
  }

  const handleRepost = () => {
    setIsReposted(!isReposted)
    setReposts(isReposted ? reposts - 1 : reposts + 1)
  }

  return (
    <div className="border-b border-gray-800 p-4 hover:bg-gray-950/50 transition-colors cursor-pointer">
      <div className="flex space-x-3">
        <Avatar>
          <AvatarImage src={post.user.avatar || "/placeholder.svg"} />
          <AvatarFallback>{post.user.name.charAt(0)}</AvatarFallback>
        </Avatar>
        
        <div className="flex-1">
          <div className="flex items-center space-x-2">
            <h3 className="font-bold hover:underline">{post.user.name}</h3>
            <span className="text-gray-500">@{post.user.username}</span>
            <span className="text-gray-500">·</span>
            <span className="text-gray-500">{post.timestamp}</span>
            <div className="ml-auto">
              <Button variant="ghost" size="sm" className="hover:bg-gray-800">
                <MoreHorizontal className="w-4 h-4" />
              </Button>
            </div>
          </div>
          
          <p className="mt-2 text-white leading-relaxed">{post.content}</p>
          
          <div className="flex items-center justify-between mt-4 max-w-md">
            <Button variant="ghost" size="sm" className="text-gray-500 hover:text-blue-500 hover:bg-blue-500/10 cursor-pointer">
              <MessageCircle className="w-5 h-5 mr-2" />
              <span>{post.comments}</span>
            </Button>
            
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={handleRepost}
              className={`hover:bg-green-500/10 cursor-pointer ${isReposted ? 'text-green-500' : 'text-gray-500 hover:text-green-500'}`}
            >
              <Repeat2 className="w-5 h-5 mr-2" />
              <span>{reposts}</span>
            </Button>
            
            <Button 
              variant="ghost" 
              size="sm" 
              onClick={handleLike}
              className={`hover:bg-red-500/10 cursor-pointer ${isLiked ? 'text-red-500' : 'text-gray-500 hover:text-red-500'}`}
            >
              <Heart className={`w-5 h-5 mr-2 ${isLiked ? 'fill-current' : ''}`} />
              <span>{likes}</span>
            </Button>
            
            <Button variant="ghost" size="sm" className="text-gray-500 hover:text-blue-500 hover:bg-blue-500/10 cursor-pointer">
              <Share className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
