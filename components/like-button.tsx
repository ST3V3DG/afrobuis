"use client";

import { useState } from "react";
import { Button } from "./ui/button";
import { PostProps } from "@/lib/types";
import { Heart } from "lucide-react";

export default function LikeButton({ post }: PostProps) {
  const [isLiked, setIsLiked] = useState(post.isLiked);
  const [likes, setLikes] = useState(post.likes);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikes(isLiked ? likes - 1 : likes + 1);
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={handleLike}
      className={`hover:bg-red-500/10 cursor-pointer ${
        isLiked
          ? "text-red-500 hover:text-red-500"
          : "text-gray-500 hover:text-red-500"
      }`}
    >
      <Heart className={`size-5 mr-2 ${isLiked ? "fill-current" : ""}`} />
      <span>{likes}</span>
    </Button>
  );
}
