import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Bookmark, Flag, MoreHorizontal } from "lucide-react";
import { PostProps } from "@/lib/types";
import LikeButton from "./like-button";
import RepostButton from "./repost-button";
import CommentButton from "./comment-button";
import ShareButton from "./share-button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "./ui/dropdown-menu";
import Link from "next/link";

export function Post({ post }: PostProps) {
  return (
    <div className="border-b border-gray-800 p-4 hover:bg-gray-950/50 transition-colors cursor-pointer">
      <div className="flex space-x-3">
        <Avatar>
          <AvatarImage src={post.user.avatar || "/placeholder.svg"} />
          <AvatarFallback>{post.user.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <div className="flex items-center space-x-2">
            <h3 className="font-bold hover:underline">{post.user.name}</h3>
            <span className="text-gray-500">@{post.user.username}</span>
            <span className="text-gray-500">·</span>
            <span className="text-gray-500">{post.timestamp}</span>
            <div className="ml-auto">
              <DropdownMenu>
                <DropdownMenuTrigger className="hover:bg-blue-600 hover:text-white cursor-pointer p-1 rounded">
                  <MoreHorizontal className="size-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent className="bg-black text-gray-400 px-0 border-gray-800">
                  <DropdownMenuItem asChild>
                    <Link
                      href="#"
                      className="cursor-pointer flex gap-2 items-center justify-start w-full py-1 hover:bg-gray-900/50 hover:text-white"
                    >
                      <Bookmark />
                      <span>Enregistrer</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link
                      href="#"
                      className="cursor-pointer flex gap-2 items-center justify-start w-full py-1 hover:bg-gray-900/50 hover:text-white"
                    >
                      <Flag />
                      <span>Signaler</span>
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          <p className="mt-2 text-white leading-relaxed">{post.content}</p>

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
