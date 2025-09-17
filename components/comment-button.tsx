"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { MessageCircle } from "lucide-react"
import { CommentDialog } from "./comment-dialog"

interface CommentButtonProps {
  post: {
    id: string
    content: string
    user: {
      name: string
      username: string
      avatar: string
    }
    timestamp: string
    likes: number
    comments: number
    reposts: number
    isLiked: boolean
    isReposted: boolean
  }
  count: number
  className?: string
}

export default function CommentButton({ post, count, className }: CommentButtonProps) {
  const [showDialog, setShowDialog] = useState(false)

  return (
    <>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => setShowDialog(true)}
        className={`text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-200 group ${className}`}
      >
        <MessageCircle className="size-4 mr-1 group-hover:scale-110 transition-transform duration-200" />
        {count > 0 && <span className="text-xs font-medium">{count}</span>}
      </Button>

      <CommentDialog open={showDialog} onOpenChange={setShowDialog} post={post} />
    </>
  )
}
