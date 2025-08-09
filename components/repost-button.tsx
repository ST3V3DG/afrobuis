"use client"

import { useState } from "react";
import { Button } from "./ui/button";
import { PostProps } from "@/lib/types";
import { Repeat2 } from "lucide-react";

export default function RepostButton({ post }: PostProps) {
  const [isReposted, setIsReposted] = useState(post.isReposted);
  const [reposts, setReposts] = useState(post.reposts);

  const handleRepost = () => {
    setIsReposted(!isReposted);
    setReposts(isReposted ? reposts - 1 : reposts + 1);
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={handleRepost}
      className={`hover:bg-green-500/10 cursor-pointer ${
        isReposted
          ? "text-green-500 hover:text-green-500"
          : "text-gray-500 hover:text-green-500"
      }`}
    >
      <Repeat2 className="size-5 mr-2" />
      <span>{reposts}</span>
    </Button>
  );
}