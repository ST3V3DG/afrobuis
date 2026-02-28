"use client";

import { formatDistanceToNow } from "date-fns";
import { Bookmark, CircleSlashed, MoreHorizontal } from "lucide-react";
import dynamic from "next/dynamic";
import { type MouseEvent, useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { PostProps } from "@/lib/types";
import Image from "next/image";

const CommentDialog = dynamic(() =>
  import("@/components/comment-dialog").then((module) => module.CommentDialog),
);

export function PostItem({ post }: PostProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showDialog, setShowDialog] = useState(false);
  const maxLength = 280;

  const toggleExpanded = (event: MouseEvent) => {
    event.stopPropagation();
    setIsExpanded(!isExpanded);
  };

  const renderContent = () => {
    if (post.content.length <= maxLength) {
      return (
        <div className="flex flex-col gap-4">
          <p className="text-foreground whitespace-pre-wrap">{post.content}</p>
          {(post.images && post.images?.length > 0) && (
            <div>
              <Image
                src={`${process.env.NEXT_PUBLIC_API_BASE_URL}${post.images[0].path}` || ""}
                alt={`post ${post.id} image`}
                width={200}
                height={200}
                className="h-full object-contain"
              />
            </div>
          )}
        </div>
      );
    }

    return (
      <div>
        <p className="text-foreground whitespace-pre-wrap">
          {isExpanded
            ? post.content
            : `${post.content.substring(0, maxLength)}...`}
        </p>
        <Button
          variant="link"
          className="p-0 text-primary hover:underline cursor-pointer rounded-xs"
          onClick={toggleExpanded}
          size="sm"
        >
          {isExpanded ? "See less" : "See more"}
        </Button>
      </div>
    );
  };

  return (
    <>
      <div
        className="p-4 hover:bg-muted/50 cursor-pointer"
        onClick={() => setShowDialog(true)}
      >
        <div className="flex space-x-3">
          <Avatar onClick={(event) => event.stopPropagation()}>
            <AvatarImage
              src={post.user.profile_photo_path}
              alt={post.user.name}
            />
            <AvatarFallback className="bg-primary/10 text-primary font-semibold uppercase">
              {post.user.name
                .split(" ")
                .map((chunk) => chunk[0])
                .join("")}
            </AvatarFallback>
          </Avatar>

          <div className="flex-1 min-w-0">
            <div className="flex items-center space-x-2">
              <h3
                className="font-semibold text-foreground"
                onClick={(event) => event.stopPropagation()}
              >
                {post.user.name}
              </h3>
              <span
                className="text-muted-foreground"
                onClick={(event) => event.stopPropagation()}
              >
                {post.user.username}
              </span>
              <span className="text-muted-foreground">·</span>
              <span className="text-muted-foreground">
                {formatDistanceToNow(post.created_at, {
                  addSuffix: true,
                })}
              </span>
              <div
                className="ml-auto"
                onClick={(event) => event.stopPropagation()}
              >
                <DropdownMenu>
                  <DropdownMenuTrigger>
                    <MoreHorizontal className="size-4 cursor-pointer" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="rounded-xs">
                    <DropdownMenuItem className="p-0 rounded-xs">
                      <Button
                        variant="link"
                        className="w-full p-0 cursor-pointer justify-start"
                      >
                        <Bookmark className="mr-1" />
                        Register
                      </Button>
                    </DropdownMenuItem>
                    <DropdownMenuItem className="p-0 rounded-xs">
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

            <div className="my-4">{renderContent()}</div>

            {/*<div className="flex items-center justify-start gap-2 mt-4 max-w-md">
							<CommentButton post={post} count={post.comments?.length} />
							 <RepostButton post={post} count={post.numberReposts} />
              <LikeButton post={post} />
							<ShareButton />
						</div>*/}
          </div>
        </div>
      </div>
      <CommentDialog
        open={showDialog}
        onOpenChange={setShowDialog}
        post={post}
      />
    </>
  );
}
