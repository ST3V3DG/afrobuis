import { Button } from "./ui/button";
import { PostProps } from "@/lib/types";
import { MessageCircle } from "lucide-react";

export default function CommentButton({ post }: PostProps) {

  return (
    <Button
      variant="ghost"
      size="sm"
      className="text-gray-500 hover:text-blue-500 hover:bg-blue-500/10 cursor-pointer"
    >
      <MessageCircle className="size-5 mr-2" />
      <span>{post.comments}</span>
    </Button>
  );
}
