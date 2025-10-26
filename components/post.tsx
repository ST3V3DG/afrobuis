"use client"

import { useState, type MouseEvent } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Bookmark, CircleSlashed, MoreHorizontal } from "lucide-react"
import CommentButton from "./comment-button"
import ShareButton from "./share-button"
import type { PostProps } from "@/lib/types"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import dynamic from "next/dynamic"

const CommentDialog = dynamic(() => import("./comment-dialog").then(module => module.CommentDialog));

export function Post({ post }: PostProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showDialog, setShowDialog] = useState(false);
  const maxLength = 280;

  const toggleExpanded = (e: MouseEvent) => {
    e.stopPropagation();
    setIsExpanded(!isExpanded);
  };

  const renderContent = () => {
    if (post.content.length <= maxLength) {
      return <p className="text-foreground whitespace-pre-wrap">{post.content}</p>;
    }

    return (
      <div>
        <p className="text-foreground whitespace-pre-wrap">
          {isExpanded ? post.content : `${post.content.substring(0, maxLength)}...`}
        </p>
        <Button
          variant="link"
          className="p-0 text-primary hover:underline cursor-pointer"
          onClick={toggleExpanded}
        >
          {isExpanded ? "See less" : "See more"}
        </Button>
      </div>
    );
  };

  return (
    <>
      <div className="p-4 hover:bg-muted/50 cursor-pointer" onClick={() => setShowDialog(true)}>
        <div className="flex space-x-3">
          <Avatar onClick={(e) => e.stopPropagation()}>
            <AvatarImage
              src={post.user.profile_photo_url || "/placeholder.svg?height=40&width=40"}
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
              <h3 className="font-semibold text-foreground" onClick={(e) => e.stopPropagation()}>{post.user.name}</h3>
              <span className="text-muted-foreground" onClick={(e) => e.stopPropagation()}>{post.user.username}</span>
              <span className="text-muted-foreground">·</span>
              <span className="text-muted-foreground">{post.created_at.slice(0, 10)}</span>
              <div className="ml-auto" onClick={(e) => e.stopPropagation()}>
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
              {renderContent()}
            </div>

            <div className="flex items-center justify-start gap-8 mt-4 max-w-md" onClick={(e) => e.stopPropagation()}>
              <CommentButton post={post} count={post.comments.length} />
              {/* <RepostButton post={post} count={post.numberReposts} />
              <LikeButton post={post} /> */}
              <ShareButton />
            </div>
          </div>
        </div>
      </div>
      <CommentDialog open={showDialog} onOpenChange={setShowDialog} post={post} />
    </>
  );
}