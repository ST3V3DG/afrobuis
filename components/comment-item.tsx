"use client"

import { useState } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Heart, MessageCircle, MoreHorizontal, ImageIcon, Smile } from "lucide-react"

interface Reply {
  id: string
  content: string
  user: {
    name: string
    username: string
    avatar: string
  }
  timestamp: string
  likes: number
  isLiked: boolean
}

interface CommentItemProps {
  comment: {
    id: string
    content: string
    user: {
      name: string
      username: string
      avatar: string
    }
    timestamp: string
    likes: number
    replies: number
    isLiked: boolean
    repliesData?: Reply[]
  }
}

export function CommentItem({ comment }: CommentItemProps) {
  const [isLiked, setIsLiked] = useState(comment.isLiked)
  const [likes, setLikes] = useState(comment.likes)
  const [showActions, setShowActions] = useState(false)
  const [showReplyInput, setShowReplyInput] = useState(false)
  const [showReplies, setShowReplies] = useState(false)
  const [replyText, setReplyText] = useState("")
  const [replies, setReplies] = useState<Reply[]>(comment.repliesData || [])
  const [isSubmittingReply, setIsSubmittingReply] = useState(false)
  const [replyFocused, setReplyFocused] = useState(false)

  const handleLike = () => {
    setIsLiked(!isLiked)
    setLikes(isLiked ? likes - 1 : likes + 1)
  }

  const handleReply = () => {
    setShowReplyInput(!showReplyInput)
    if (!showReplyInput) {
      setTimeout(() => {
        const textarea = document.querySelector(`#reply-${comment.id}`) as HTMLTextAreaElement
        textarea?.focus()
      }, 100)
    }
  }

  const handleSubmitReply = async () => {
    if (!replyText.trim()) return

    setIsSubmittingReply(true)

    // Simulate API call delay
    await new Promise((resolve) => setTimeout(resolve, 300))

    const newReply: Reply = {
      id: Date.now().toString(),
      content: replyText,
      user: {
        name: "You",
        username: "@you",
        avatar: "/placeholder.svg?height=32&width=32",
      },
      timestamp: "now",
      likes: 0,
      isLiked: false,
    }

    setReplies([...replies, newReply])
    setReplyText("")
    setShowReplyInput(false)
    setShowReplies(true)
    setIsSubmittingReply(false)
    setReplyFocused(false)
  }

  const handleLikeReply = (replyId: string) => {
    setReplies(
      replies.map((reply) =>
        reply.id === replyId
          ? {
              ...reply,
              isLiked: !reply.isLiked,
              likes: reply.isLiked ? reply.likes - 1 : reply.likes + 1,
            }
          : reply,
      ),
    )
  }

  const replyCharacterCount = replyText.length
  const maxCharacters = 280
  const isReplyOverLimit = replyCharacterCount > maxCharacters

  return (
    <div
      className="p-6 hover:bg-muted/30 transition-all duration-200 group"
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
      <div className="flex space-x-3">
        <Avatar className="h-10 w-10 ring-2 ring-border group-hover:ring-primary/20 transition-all duration-200">
          <AvatarImage src={comment.user.avatar || "/placeholder.svg"} alt={comment.user.name} />
          <AvatarFallback className="bg-muted text-muted-foreground font-semibold">
            {comment.user.name.charAt(0)}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2">
            <h4 className="font-semibold text-sm hover:underline cursor-pointer transition-all duration-200">
              {comment.user.name}
            </h4>
            <span className="text-muted-foreground text-sm">{comment.user.username}</span>
            <span className="text-muted-foreground text-sm">·</span>
            <span className="text-muted-foreground text-sm">{comment.timestamp}</span>
            {showActions && (
              <Button
                variant="ghost"
                size="sm"
                className="ml-auto p-1 h-auto opacity-0 group-hover:opacity-100 transition-all duration-200 hover:bg-muted"
              >
                <MoreHorizontal className="h-4 w-4 text-muted-foreground" />
              </Button>
            )}
          </div>
          <p className="mt-2 text-sm leading-relaxed">{comment.content}</p>

          {/* Comment Actions */}
          <div className="flex items-center space-x-6 mt-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleReply}
              className="text-muted-foreground hover:text-primary hover:bg-primary/10 p-0 h-auto transition-all duration-200 group/reply"
            >
              <MessageCircle className="h-4 w-4 mr-1 group-hover/reply:scale-110 transition-transform duration-200" />
              {comment.replies + replies.length > 0 && (
                <span className="text-xs font-medium">{comment.replies + replies.length}</span>
              )}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleLike}
              className={`hover:bg-red-500/10 p-0 h-auto transition-all duration-200 group/like ${
                isLiked ? "text-red-500" : "text-muted-foreground hover:text-red-500"
              }`}
            >
              <Heart
                className={`h-4 w-4 mr-1 group-hover/like:scale-110 transition-transform duration-200 ${isLiked ? "fill-current" : ""}`}
              />
              {likes > 0 && <span className="text-xs font-medium">{likes}</span>}
            </Button>
          </div>

          {/* Enhanced Reply Input */}
          {showReplyInput && (
            <div className="mt-4 animate-in slide-in-from-top-2 duration-300">
              <div className="flex space-x-3">
                <Avatar className="h-8 w-8 ring-2 ring-primary/20">
                  <AvatarImage src="/placeholder.svg?height=24&width=24" alt="You" />
                  <AvatarFallback className="text-xs bg-primary text-primary-foreground font-semibold">
                    Y
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div
                    className={`relative transition-all duration-200 ${replyFocused ? "ring-2 ring-primary/20 rounded-lg" : ""}`}
                  >
                    <Textarea
                      id={`reply-${comment.id}`}
                      placeholder={`Reply to ${comment.user.name}`}
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      onFocus={() => setReplyFocused(true)}
                      onBlur={() => setReplyFocused(false)}
                      className={`min-h-[80px] resize-none text-sm border-none p-3 transition-all duration-200 ${
                        replyFocused ? "bg-muted/30" : "bg-muted/10"
                      }`}
                      maxLength={maxCharacters + 50}
                      disabled={isSubmittingReply}
                    />

                    {/* Character count for reply */}
                    {(replyFocused || replyText.length > 0) && (
                      <div
                        className={`absolute bottom-2 right-2 text-xs transition-colors ${
                          isReplyOverLimit
                            ? "text-red-500"
                            : replyCharacterCount > maxCharacters * 0.8
                              ? "text-yellow-500"
                              : "text-muted-foreground"
                        }`}
                      >
                        {replyCharacterCount}/{maxCharacters}
                      </div>
                    )}
                  </div>

                  <div
                    className={`flex justify-between items-center mt-3 transition-all duration-200 ${
                      replyFocused ? "opacity-100" : "opacity-70"
                    }`}
                  >
                    <div className="flex items-center space-x-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 w-7 p-0 text-primary hover:bg-primary/10 transition-colors"
                        disabled={isSubmittingReply}
                      >
                        <ImageIcon className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-7 w-7 p-0 text-primary hover:bg-primary/10 transition-colors"
                        disabled={isSubmittingReply}
                      >
                        <Smile className="h-3 w-3" />
                      </Button>
                    </div>

                    <div className="flex space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setShowReplyInput(false)
                          setReplyText("")
                          setReplyFocused(false)
                        }}
                        disabled={isSubmittingReply}
                        className="text-muted-foreground hover:text-foreground transition-colors"
                      >
                        Cancel
                      </Button>
                      <Button
                        size="sm"
                        onClick={handleSubmitReply}
                        disabled={!replyText.trim() || isSubmittingReply || isReplyOverLimit}
                        className={`px-4 font-semibold transition-all duration-200 ${
                          replyText.trim() && !isReplyOverLimit
                            ? "bg-primary hover:bg-primary/90 text-primary-foreground shadow-md hover:shadow-lg"
                            : "bg-muted text-muted-foreground cursor-not-allowed"
                        }`}
                      >
                        {isSubmittingReply ? (
                          <div className="flex items-center space-x-1">
                            <div className="w-3 h-3 border-2 border-current border-t-transparent rounded-full animate-spin" />
                            <span>Replying...</span>
                          </div>
                        ) : (
                          "Reply"
                        )}
                      </Button>
                    </div>
                  </div>

                  {/* Error message for reply character limit */}
                  {isReplyOverLimit && (
                    <div className="mt-2 text-sm text-red-500 animate-in slide-in-from-top-1 duration-200">
                      Your reply is too long. Please keep it under {maxCharacters} characters.
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Show Replies Toggle */}
          {(comment.replies > 0 || replies.length > 0) && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowReplies(!showReplies)}
              className="mt-3 text-primary hover:text-primary/80 hover:bg-primary/10 p-0 h-auto text-sm font-medium transition-all duration-200"
            >
              {showReplies ? "Hide" : "Show"} {comment.replies + replies.length}{" "}
              {comment.replies + replies.length === 1 ? "reply" : "replies"}
            </Button>
          )}

          {/* Enhanced Replies List */}
          {showReplies && (
            <div className="mt-4 space-y-4 animate-in slide-in-from-top-2 duration-300">
              {replies.map((reply, index) => (
                <div
                  key={reply.id}
                  className="flex space-x-3 animate-in slide-in-from-left-2 duration-300"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <Avatar className="h-7 w-7 ring-1 ring-border">
                    <AvatarImage src={reply.user.avatar || "/placeholder.svg"} alt={reply.user.name} />
                    <AvatarFallback className="text-xs bg-muted text-muted-foreground font-semibold">
                      {reply.user.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2">
                      <h5 className="font-semibold text-xs hover:underline cursor-pointer transition-all duration-200">
                        {reply.user.name}
                      </h5>
                      <span className="text-muted-foreground text-xs">{reply.user.username}</span>
                      <span className="text-muted-foreground text-xs">·</span>
                      <span className="text-muted-foreground text-xs">{reply.timestamp}</span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed">{reply.content}</p>

                    {/* Reply Actions */}
                    <div className="flex items-center space-x-4 mt-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-muted-foreground hover:text-primary hover:bg-primary/10 p-0 h-auto transition-all duration-200 group/reply-action"
                      >
                        <MessageCircle className="h-3 w-3 mr-1 group-hover/reply-action:scale-110 transition-transform duration-200" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleLikeReply(reply.id)}
                        className={`hover:bg-red-500/10 p-0 h-auto transition-all duration-200 group/like-reply ${
                          reply.isLiked ? "text-red-500" : "text-muted-foreground hover:text-red-500"
                        }`}
                      >
                        <Heart
                          className={`h-3 w-3 mr-1 group-hover/like-reply:scale-110 transition-transform duration-200 ${reply.isLiked ? "fill-current" : ""}`}
                        />
                        {reply.likes > 0 && <span className="text-xs font-medium">{reply.likes}</span>}
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
