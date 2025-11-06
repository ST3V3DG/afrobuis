"use client";

import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { ImageIcon, Smile, MapPin } from "lucide-react";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { toast } from "sonner";
import Loader from "./loader";
import { addComment } from "@/server/comment";
import { useUserStore } from "@/state/use-store";
import type { AddCommentType } from "@/lib/types";

export default function CommentComposer(
  { post_id, parent_id }: { post_id: number; parent_id?: number }
) {
  const [comment, setComment] = useState<string>("");
  const { user } = useUserStore();
  const queryClient = useQueryClient();

  const commentMutation = useMutation({
    mutationFn: async (data: AddCommentType) => addComment(data),
    onSuccess: (response) => {
        if (response.status === "success") {
            toast.success("Success !", {
                description: "Comment added successfully !",
            });
            const newComment = response.data;

            queryClient.setQueryData(['post-comments', post_id], (old: any) => {
                if (!old || !old.data || !old.data.data || !old.data.data.data) {
                    return {
                        data: { data: { data: [newComment] } }
                    };
                }

                return {
                  ...old,
                  data: {
                    ...old.data,
                    data: {
                        ...old.data.data,
                        data: [newComment, ...old.data.data.data],
                    }
                  },
                };
            });
            setComment("");
        }
    },
    onError: (error: AxiosError<{ message: string }>) => {
        toast.error("Operation failed !", {
            description: error.message || "Oops ! Something went wrong. Try again please.",
        });
        queryClient.invalidateQueries({ queryKey: ['post-comments', post_id] });
    },
 });

 const characterCount = comment?.length;
 const maxCharacters = 280;
 const isOverLimit = characterCount > maxCharacters;

  return (
    <div className="p-6 py-4">
        <div className="flex space-x-3">
            <Avatar className="size-10 ring-2 ring-primary/20">
            <AvatarImage
                src={user?.profile_photo_url || "/placeholder.svg"}
                alt={user?.name}
            />
            <AvatarFallback className="bg-primary text-primary-foreground font-semibold">
                {(user?.name?.charAt(0)?.toUpperCase()) ?? "?"}
            </AvatarFallback>
            </Avatar>
            <div className="flex-1">
            <div
                className={`relative bg-transparent border-none rounded-xs`}
            >
                <Textarea
                id="reply-textarea"
                placeholder="Post your reply"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className={`text-xl bg-transparent border-none placeholder:text-muted-foreground resize-none min-h-[120px] rounded-xs focus-visible:ring-0 text-foreground`}
                maxLength={maxCharacters + 50} // Allow slight overflow for warning
                />

                {/* Character count indicator */}
                {(comment?.length > 0) && (
                <div
                    className={`absolute bottom-2 right-2 text-xs ${
                    isOverLimit
                        ? "text-red-500"
                        : characterCount > maxCharacters * 0.8
                        ? "text-yellow-500"
                        : "text-muted-foreground"
                    }`}
                >
                    {characterCount}/{maxCharacters}
                </div>
                )}
            </div>

            {/* Enhanced Action Bar */}
            <div
                className={`flex justify-between items-center mt-3 opacity-70`}
            >
                <div className="flex items-center space-x-1">
                <Button
                    variant="ghost"
                    size="sm"
                    className="size-8 p-0 text-primary hover:bg-primary/10 rounded-xs"
                    disabled={commentMutation.isPending}
                >
                    <ImageIcon className="size-4" />
                </Button>
                <Button
                    variant="ghost"
                    size="sm"
                    className="size-8 p-0 text-primary hover:bg-primary/10 rounded-xs"
                    disabled={commentMutation.isPending}
                >
                    <Smile className="size-4" />
                </Button>
                <Button
                    variant="ghost"
                    size="sm"
                    className="size-8 p-0 text-primary hover:bg-primary/10 rounded-xs"
                    disabled={commentMutation.isPending}
                >
                    <MapPin className="size-4" />
                </Button>
                </div>

                <Button
                onClick={() => commentMutation.mutate({post_id: Number(post_id), parent_id: parent_id, content: comment.trim()})}
                disabled={!comment.trim() || commentMutation.isPending || isOverLimit}
                className="bg-primary hover:bg-primary/90 rounded-xs cursor-pointer text-white disabled:text-primary-foreground disabled:bg-primary/90"
                >
                { commentMutation.isPending ? <Loader size="sm" /> : "Comment"}
                </Button>
            </div>

            {/* Error message for character limit */}
            {isOverLimit && (
                <div className="mt-2 text-sm text-red-500 animate-in slide-in-from-top-1 duration-200">
                Your reply is too long. Please keep it under {maxCharacters}{" "}
                characters.
                </div>
            )}
            </div>
        </div>
        </div>
  );
}