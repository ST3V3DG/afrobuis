"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ImageIcon, Smile, Calendar, MapPin } from "lucide-react"
import { addPost } from "@/server/post"
import { useMutation } from "@tanstack/react-query"
import { AxiosError } from "axios"
import { toast } from "sonner"
import Loader from "./loader"
import { AddPostType } from "@/lib/types"
import { useUserStore } from "@/state/use-store"

export function PostComposer() {
  const [content, setContent] = useState<string>("")
  const { user } = useUserStore();
  const addPostMutation = useMutation({
    mutationFn: async (data: AddPostType) => {
      const response = await addPost(data);
      return response;
    },
    onSuccess: (response) => {
      if (response.status === "success") {
        toast.success("Success", {
          description: response.message || "Post added.",
        });
      } else {
        toast.error("Post add failed !", {
          description:
            response.message || "Failed to send your post.",
        });
      }
    },
    onError: (error: AxiosError<{ message: string }>) => {
      toast.error("Operation failed !", {
        description:
          error.message ||
          "Oops ! Something went wrong. Try again please.",
      });
    },
  });

  const handleSubmit = () => {
    if (content.trim()) {
      addPostMutation.mutate({
        title: "announcement",
        content: content.trim(),
        post_type: "annonce_job",
        tag: [1],
      });
    }
  }

  return (
    <div className="border-b p-4 bg-card">
      <div className="flex space-x-3">
        <Avatar>
          <AvatarImage src={user?.profile_photo_url} alt={user?.name} />
          <AvatarFallback className="bg-muted text-muted-foreground">
            {(user?.name?.charAt(0)?.toUpperCase() ?? "").trim() || "?"}
          </AvatarFallback>
        </Avatar>        <div className="flex-1">
          <Textarea
            id="post-textarea"
            placeholder="What's happening?"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="bg-transparent border-none text-xl placeholder:text-muted-foreground resize-none min-h-[120px] rounded-xs focus-visible:ring-0 text-foreground"
          />

          <div className="flex items-center justify-between mt-4">
            <div className="flex space-x-4">
              <Button
                variant="ghost"
                size="sm"
                className="text-primary hover:text-primary/80 cursor-pointer hover:bg-primary/10 rounded-xs"
                disabled={addPostMutation.isPending}
              >
                <ImageIcon className="size-5" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-primary hover:text-primary/80 cursor-pointer hover:bg-primary/10 rounded-xs"
                disabled={addPostMutation.isPending}
              >
                <Smile className="size-5" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-primary hover:text-primary/80 cursor-pointer hover:bg-primary/10 rounded-xs"
                disabled={addPostMutation.isPending}
              >
                <Calendar className="size-5" />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-primary hover:text-primary/80 cursor-pointer hover:bg-primary/10 rounded-xs"
              >
                <MapPin className="size-5" />
              </Button>
            </div>

            <Button
              onClick={handleSubmit}
              disabled={!content.trim() || addPostMutation.isPending}
              className="bg-primary hover:bg-primary/90 rounded-xs cursor-pointer text-primary-foreground"
            >
              {addPostMutation.isPending ? <Loader size="sm" /> : "Post"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
