"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ImageIcon, Smile, Calendar, MapPin } from "lucide-react"

type PostComposerProps = {
  onPost?: (content: string) => void;
};

export function PostComposer({ onPost }: PostComposerProps) {
  const [content, setContent] = useState<string>("")

  const handleSubmit = () => {
    if (content.trim()) {
      onPost?.(content)
      setContent("")
    }
  }

  return (
    <div className="border-b p-4 bg-card">
      <div className="flex space-x-3">
        <Avatar>
          <AvatarImage src="/placeholder.svg?height=40&width=40" />
          <AvatarFallback className="bg-muted text-muted-foreground">JD</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <Textarea
            placeholder="What's happening?"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="bg-transparent border-none text-xl placeholder:text-muted-foreground resize-none min-h-[120px] rounded-none focus-visible:ring-0 text-foreground"
          />

          <div className="flex items-center justify-between mt-4">
            <div className="flex space-x-4">
              <Button
                variant="ghost"
                size="sm"
                className="text-primary hover:text-primary/80 cursor-pointer hover:bg-primary/10"
              >
                <ImageIcon className="size-5" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-primary hover:text-primary/80 cursor-pointer hover:bg-primary/10"
              >
                <Smile className="size-5" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-primary hover:text-primary/80 cursor-pointer hover:bg-primary/10"
              >
                <Calendar className="size-5" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-primary hover:text-primary/80 cursor-pointer hover:bg-primary/10"
              >
                <MapPin className="size-5" />
              </Button>
            </div>

            <Button
              onClick={handleSubmit}
              disabled={!content.trim()}
              className="bg-primary hover:bg-primary/90 rounded-xs cursor-pointer text-primary-foreground"
            >
              Post
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
