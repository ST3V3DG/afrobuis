"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Image, Smile, Calendar, MapPin } from 'lucide-react'

interface PostComposerProps {
  onPost: (content: string) => void
}

export function PostComposer({ onPost }: PostComposerProps) {
  const [content, setContent] = useState("")

  const handleSubmit = () => {
    if (content.trim()) {
      onPost(content)
      setContent("")
    }
  }

  return (
    <div className="border-b border-gray-800 p-4">
      <div className="flex space-x-3">
        <Avatar>
          <AvatarImage src="/placeholder.svg?height=40&width=40" />
          <AvatarFallback>JD</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <Textarea
            placeholder="What's happening?"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="bg-transparent border-none text-xl placeholder-gray-500 resize-none min-h-[120px] focus-visible:ring-0"
          />
          
          <div className="flex items-center justify-between mt-4">
            <div className="flex space-x-4">
              <Button variant="ghost" size="sm" className="text-blue-500 hover:text- cursor-pointer hover:bg-blue-500/10">
                <Image className="size-5" />
              </Button>
              <Button variant="ghost" size="sm" className="text-blue-500 hover:text- cursor-pointer hover:bg-blue-500/10">
                <Smile className="size-5" />
              </Button>
              <Button variant="ghost" size="sm" className="text-blue-500 hover:text- cursor-pointer hover:bg-blue-500/10">
                <Calendar className="size-5" />
              </Button>
              <Button variant="ghost" size="sm" className="text-blue-500 hover:text- cursor-pointer hover:bg-blue-500/10">
                <MapPin className="size-5" />
              </Button>
            </div>
            
            <Button 
              onClick={handleSubmit}
              disabled={!content.trim()}
              className="bg-blue-500 hover:bg-blue-600 rounded px-6 cursor-pointer"
            >
              Post
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
