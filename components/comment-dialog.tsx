"use client"

import { useState } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { Heart, MessageCircle, Repeat2, Share, ImageIcon, Smile, MapPin } from "lucide-react"
import { CommentItem } from "./comment-item"
import { Post } from "@/lib/types"

interface CommentDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  post: Post
}

// Fake comments data with replies
const fakeComments = [
  {
    id: "1",
    content: "Congratulations! This looks amazing. Can't wait to try it out!",
    user: {
      name: "Emma Davis",
      username: "@emmad",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    timestamp: "1h",
    likes: 12,
    replies: 2,
    isLiked: true,
    repliesData: [
      {
        id: "1-1",
        content: "I agree! The design is really clean.",
        user: {
          name: "John Smith",
          username: "@johnsmith",
          avatar: "/placeholder.svg?height=32&width=32",
        },
        timestamp: "45m",
        likes: 3,
        isLiked: false,
      },
      {
        id: "1-2",
        content: "Thanks for the feedback! Really appreciate it.",
        user: {
          name: "Alex Johnson",
          username: "@alexj",
          avatar: "/placeholder.svg?height=32&width=32",
        },
        timestamp: "30m",
        likes: 1,
        isLiked: true,
      },
    ],
  },
  {
    id: "2",
    content: "What tech stack did you use for this project? Really curious about the architecture decisions.",
    user: {
      name: "David Kim",
      username: "@davidk",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    timestamp: "45m",
    likes: 8,
    replies: 1,
    isLiked: false,
    repliesData: [
      {
        id: "2-1",
        content: "Looks like Next.js and TypeScript based on the repo!",
        user: {
          name: "Sarah Wilson",
          username: "@sarahw",
          avatar: "/placeholder.svg?height=32&width=32",
        },
        timestamp: "20m",
        likes: 2,
        isLiked: false,
      },
    ],
  },
  {
    id: "3",
    content: "This is exactly what I've been looking for! When will it be available?",
    user: {
      name: "Lisa Chen",
      username: "@lisac",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    timestamp: "30m",
    likes: 5,
    replies: 0,
    isLiked: false,
  },
  {
    id: "4",
    content: "Great work! The UI looks really clean and intuitive. Love the attention to detail.",
    user: {
      name: "Ryan Wilson",
      username: "@ryanw",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    timestamp: "15m",
    likes: 3,
    replies: 0,
    isLiked: true,
  },
  {
    id: "5",
    content: "Inspiring! This motivates me to work on my own side project. Thanks for sharing the journey!",
    user: {
      name: "Sofia Rodriguez",
      username: "@sofiar",
      avatar: "/placeholder.svg?height=32&width=32",
    },
    timestamp: "10m",
    likes: 7,
    replies: 1,
    isLiked: false,
    repliesData: [
      {
        id: "5-1",
        content: "Same here! Let's build something amazing together.",
        user: {
          name: "Mike Torres",
          username: "@miket",
          avatar: "/placeholder.svg?height=32&width=32",
        },
        timestamp: "5m",
        likes: 1,
        isLiked: false,
      },
    ],
  },
]

export function CommentDialog({ open, onOpenChange, post }: CommentDialogProps) {
  const [comment, setComment] = useState("")
  const [comments, setComments] = useState(fakeComments)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isFocused, setIsFocused] = useState(false)

  const handleSubmit = async () => {
    if (!comment.trim()) return

    setIsSubmitting(true)

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 500))

    const newComment = {
      id: Date.now().toString(),
      content: comment,
      user: {
        name: "You",
        username: "@you",
        avatar: "/placeholder.svg?height=32&width=32",
      },
      timestamp: "now",
      likes: 0,
      replies: 0,
      isLiked: false,
    }

    setComments([newComment, ...comments])
    setComment("")
    setIsSubmitting(false)
    setIsFocused(false)
  }

  const characterCount = comment.length
  const maxCharacters = 280
  const isOverLimit = characterCount > maxCharacters

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl overflow-y-scroll rounded-xs no-scrollbar max-h-[90vh] p-0 gap-0">
        <DialogHeader className="p-6 pb-0">
          <DialogTitle className="sr-only">Post Comments</DialogTitle>
        </DialogHeader>

        <div className="flex flex-col h-full rounded-xs">
          {/* Original Post */}
          <div className="p-6 pb-4">
            <div className="flex space-x-3">
              <Avatar className="size-10 ring-2 ring-primary/10">
                <AvatarImage
                  src={post.user.avatar || "/placeholder.svg"}
                  alt={post.user.name}
                />
                <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                  {post.user.name.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2">
                  <h3 className="font-semibold text-sm">{post.user.name}</h3>
                  <span className="text-muted-foreground text-sm">
                    {post.user.username}
                  </span>
                  <span className="text-muted-foreground text-sm">·</span>
                  <span className="text-muted-foreground text-sm">
                    {post.timestamp}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed">{post.content}</p>

                {/* Post Actions */}
                <div className="flex items-center justify-between mt-4 max-w-md">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors p-0"
                  >
                    <MessageCircle className="size-4 mr-1" />
                    <span className="text-xs">{post.comments}</span>
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className={`hover:text-green-500 hover:bg-green-500/10 transition-colors p-0 ${post.isReposted ? "text-green-500" : "text-muted-foreground"}`}
                  >
                    <Repeat2 className="size-4 mr-1" />
                    <span className="text-xs">{post.reposts}</span>
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className={`hover:text-red-500 hover:bg-red-500/10 transition-colors p-0 ${post.isLiked ? "text-red-500" : "text-muted-foreground"}`}
                  >
                    <Heart
                      className={`size-4 mr-1 ${post.isLiked ? "fill-current" : ""}`}
                    />
                    <span className="text-xs">{post.likes}</span>
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors p-0"
                  >
                    <Share className="size-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>

          <Separator />

          {/* Enhanced Comment Input */}
          <div className="p-6 py-4">
            <div className="flex space-x-3">
              <Avatar className="size-10 ring-2 ring-primary/20">
                <AvatarImage
                  src="/placeholder.svg?height=32&width=32"
                  alt="You"
                />
                <AvatarFallback className="bg-primary text-primary-foreground font-semibold">
                  Y
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div
                  className={`relative transition-all duration-200 ${isFocused ? "ring-2 ring-primary/20 rounded-xs" : ""}`}
                >
                  <Textarea
                    placeholder="Post your reply"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    className={`min-h-[100px] resize-none border-none p-3 text-base rounded-xs placeholder:text-muted-foreground focus-visible:ring-0 transition-all duration-200 ${
                      isFocused ? "bg-muted/30" : "bg-transparent"
                    }`}
                    maxLength={maxCharacters + 50} // Allow slight overflow for warning
                  />

                  {/* Character count indicator */}
                  {(isFocused || comment.length > 0) && (
                    <div
                      className={`absolute bottom-2 right-2 text-xs transition-colors ${
                        isOverLimit
                          ? "text-red-500"
                          : characterCount > maxCharacters * 0.8
                            ? "text-yellow-500"
                            : "text-muted-foreground"
                      }`}
                    >
                      {characterCount}/{maxCharacters}
                    </div>
                  )}
                </div>

                {/* Enhanced Action Bar */}
                <div
                  className={`flex justify-between items-center mt-3 transition-all duration-200 ${
                    isFocused ? "opacity-100" : "opacity-70"
                  }`}
                >
                  <div className="flex items-center space-x-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="size-8 p-0 text-primary hover:bg-primary/10 transition-colors rounded-xs"
                      disabled={isSubmitting}
                    >
                      <ImageIcon className="size-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="size-8 p-0 text-primary hover:bg-primary/10 transition-colors rounded-xs"
                      disabled={isSubmitting}
                    >
                      <Smile className="size-4" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="size-8 p-0 text-primary hover:bg-primary/10 transition-colors rounded-xs"
                      disabled={isSubmitting}
                    >
                      <MapPin className="size-4" />
                    </Button>
                  </div>

                  <Button
                    onClick={handleSubmit}
                    disabled={!comment.trim() || isSubmitting || isOverLimit}
                    className={`px-6 py-2 font-semibold transition-all duration-200 rounded-xs ${
                      comment.trim() && !isOverLimit
                        ? "bg-primary hover:bg-primary/90 text-primary-foreground shadow-md hover:shadow-lg"
                        : "bg-muted text-muted-foreground cursor-not-allowed"
                    }`}
                  >
                    {isSubmitting ? (
                      <div className="flex items-center space-x-2">
                        <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                        <span>Posting...</span>
                      </div>
                    ) : (
                      "Reply"
                    )}
                  </Button>
                </div>

                {/* Error message for character limit */}
                {isOverLimit && (
                  <div className="mt-2 text-sm text-red-500 animate-in slide-in-from-top-1 duration-200">
                    Your reply is too long. Please keep it under {maxCharacters}{" "}
                    characters.
                  </div>
                )}
              </div>
            </div>
          </div>

          <Separator />

          {/* Comments List */}
          <ScrollArea className="flex-1">
            <div className="divide-y divide-border">
              {comments.map((comment, index) => (
                <div
                  key={comment.id}
                  className="animate-in slide-in-from-top-2 duration-300"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <CommentItem comment={comment} />
                </div>
              ))}
            </div>
          </ScrollArea>
        </div>
      </DialogContent>
    </Dialog>
  );
}
