"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { formatDistanceToNow } from "date-fns";
import { AlertTriangle } from "lucide-react";
import Image from "next/image";
import { toast } from "sonner";
import { CommentItem } from "@/components/comment-item";
import { Composer } from "@/components/composer";
// import {ShareButton} from "@/components/share-button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import type { AddCommentType, Comment, CommentDialogProps } from "@/lib/types";
import { addComment, getPostComments } from "@/server/comment";
import { PostItem } from "./post-item";

export function CommentDialog({
  open,
  onOpenChange,
  post,
}: CommentDialogProps) {
  const queryClient = useQueryClient();
  const commentsQuery = useQuery({
    queryKey: ["post-comments", post.id],
    queryFn: async () => getPostComments(post.id),
    refetchOnWindowFocus: false,
  });

  const commentMutation = useMutation({
    mutationFn: async (data: AddCommentType) => addComment(data),
    onSuccess: (response) => {
      if (response.status === "success") {
        toast.success("Success !", {
          description: "Comment added successfully !",
        });
        const newComment = response.data.data;

        queryClient.setQueryData(["post-comments", post.id], (old: any) => {
          if (!old || !old.data || !old.data.data || !old.data.data.data) {
            return {
              data: { data: { data: [newComment] } },
            };
          }

          return {
            ...old,
            data: {
              ...old.data,
              data: {
                ...old.data.data,
                data: [newComment, ...old.data.data.data],
              },
            },
          };
        });
      }
    },
    onError: (error: AxiosError<{ message: string }>) => {
      toast.error("Operation failed !", {
        description:
          error.message || "Oops ! Something went wrong. Try again please.",
      });
      queryClient.invalidateQueries({
        queryKey: ["post-comments", post.id],
      });
    },
  });

  const handleCommentSubmit = ({ content }: { content: string }) => {
    commentMutation.mutate({
      post_id: Number(post.id),
      content: content.trim(),
    });
  };

  if (commentsQuery.isError) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent
          className="max-w-2xl overflow-y-scroll rounded-xs no-scrollbar max-h-[90vh] p-0 gap-0"
          aria-describedby="comments-dialog-error"
        >
          <div
            id="comments-dialog-error"
            className="text-secondary flex items-center justify-center gap-2 p-6"
          >
            <AlertTriangle />
            <p>
              Error:{" "}
              {commentsQuery.error instanceof Error
                ? commentsQuery.error.message
                : "Something went wrong loading comments."}
            </p>
          </div>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="max-w-2xl overflow-y-scroll rounded-xs no-scrollbar max-h-[90vh] p-0 gap-0"
        aria-describedby="Comments dialog"
      >
        <DialogHeader className="p-6 pb-0">
          <DialogTitle className="sr-only">Post Comments</DialogTitle>
        </DialogHeader>

        <div className="flex flex-col h-full rounded-xs">
          {/* Original Post */}
          <PostItem post={post} shouldHandlePostClick={false} />

          <Separator />

          {/* Enhanced Comment Input */}
          <div className="p-4">
            <Composer
              className="[&_textarea]:text-sm border"
              onSubmit={handleCommentSubmit}
              placeholder="Post your reply"
              isReply={true}
            />
          </div>

          <Separator />

          {/* Comments List */}
          <ScrollArea className="flex-1">
            <div className="divide-y divide-border">
              {commentsQuery.data?.data?.data?.data?.map((comment: Comment) => (
                <CommentItem key={comment.id} comment={comment} />
              ))}
            </div>
          </ScrollArea>
        </div>
      </DialogContent>
    </Dialog>
  );
}
