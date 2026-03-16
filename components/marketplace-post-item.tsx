"use client";

import { formatDistanceToNow } from "date-fns";
import { Bookmark, CircleSlashed, MoreHorizontal } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { MouseEvent } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { Post } from "@/lib/types";

export function MarketplacePostItem({
  post,
}: {
  post: Post;
  shouldHandlePostClick?: boolean;
}) {
  const router = useRouter();

  function handleUserNameClick(event: MouseEvent) {
    event.stopPropagation();
    router.push(`/users/${post.user.id}`);
  }

  return (
    <Link href={`/marketplace/${post.id}`} className="h-72">
      <div className="flex-1 min-w-0 gap-6 flex flex-col">
        <div className="flex items-center gap-1">
          <Avatar className="mr-1" onClick={(event) => event.stopPropagation()}>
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
          <h3
            className="font-semibold text-foreground line-clamp-1"
            title={post.user.name}
            onClick={(event) => handleUserNameClick(event)}
          >
            {post.user.name}
          </h3>
          {/*<span
								className="text-muted-foreground"
								onClick={(event) => event.stopPropagation()}
							>
								{`@${post.user.name.replace(" ", "")}`}
							</span>*/}
          <span className="text-muted-foreground">·</span>
          <span
            className="text-muted-foreground line-clamp-1"
            title={formatDistanceToNow(post.created_at, {
              addSuffix: true,
            })}
          >
            {formatDistanceToNow(post.created_at, {
              addSuffix: true,
            })}
          </span>
          <div className="ml-auto" onClick={(event) => event.stopPropagation()}>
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

        <div>
          <div className="flex flex-col gap-4">
            {
              <div className="h-72 overflow-hidden">
                <Image
                  src={
                    post.images && post.images?.length > 0
                      ? `${process.env.NEXT_PUBLIC_API_BASE_URL}${post.images?.[0]?.path}`
                      : `${process.env.NEXT_PUBLIC_BASE_URL}/images/favicon.png`
                  }
                  alt={`post ${post.id} image`}
                  width={200}
                  height={200}
                  className="size-full object-cover"
                />
              </div>
            }
            <p className="flex items-center justify-between">
              <span className="line-clamp-1 shrink">{post.title}</span>
              <span className="font-bold text-end grow">{`${post.unit_price ?? 0} ${post.currency ?? "XAF"}`}</span>
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
}
