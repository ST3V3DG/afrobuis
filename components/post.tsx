import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Bookmark, CircleSlashed, HandPlatter, MoreHorizontal } from "lucide-react"
import LikeButton from "./like-button"
import CommentButton from "./comment-button"
import RepostButton from "./repost-button"
import ShareButton from "./share-button"
import type { PostProps } from "@/lib/types"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  // DropdownMenuLabel,
  // DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function Post({ post }: PostProps) {
  return (
    <div className="p-4 hover:bg-muted/50 transition-colors cursor-pointer">
      <div className="flex space-x-3">
        <Avatar>
          <AvatarImage
            src={post.user.profile_photo_path || "/placeholder.svg?height=40&width=40"}
            alt={post.user.name}
          />
          <AvatarFallback className="bg-muted text-muted-foreground">
            {post.user.name
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </AvatarFallback>
        </Avatar>

        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2">
            <h3 className="font-semibold text-foreground">{post.user.name}</h3>
            <span className="text-muted-foreground">{post.user.username}</span>
            <span className="text-muted-foreground">·</span>
            <span className="text-muted-foreground">{post.timestamp}</span>
            <div className="ml-auto">
              <DropdownMenu>
                <DropdownMenuTrigger>
                  <MoreHorizontal className="size-4 cursor-pointer" />
                </DropdownMenuTrigger>
                <DropdownMenuContent className="rounded-xs">
                  <DropdownMenuItem className="p-0">
                    <Button
                      variant="link"
                      className="w-full p-0 cursor-pointer justify-start"
                    >
                      <Bookmark className="mr-1" />
                      Register
                    </Button>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="p-0">
                    <Button
                      variant="link"
                      className="w-full p-0 cursor-pointer justify-start"
                    >
                      <CircleSlashed className="mr-1" />
                      Not interested
                    </Button>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          <div className="mt-2">
            <p className="text-foreground whitespace-pre-wrap">
              {post.content}
            </p>
          </div>

          <div className="flex items-center justify-between mt-4 max-w-md">
            <CommentButton post={post} />
            <RepostButton post={post} />
            <LikeButton post={post} />
            <ShareButton />
          </div>
        </div>
      </div>
    </div>
  );
}
