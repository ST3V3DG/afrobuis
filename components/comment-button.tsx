import { Button } from "./ui/button"
import { MessageCircle } from "lucide-react"
import type { PostProps } from "@/lib/types"

export default function CommentButton({ post }: PostProps) {
  return (
    <Button
      variant="ghost"
      size="sm"
      className="text-muted-foreground hover:text-primary hover:bg-primary/10 cursor-pointer"
    >
      <MessageCircle className="size-5 mr-2" />
      <span>{post.comments}</span>
    </Button>
  )
}
