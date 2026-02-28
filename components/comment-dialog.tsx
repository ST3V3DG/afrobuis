"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { formatDistanceToNow } from "date-fns";
import { AlertTriangle } from "lucide-react";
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
import Image from "next/image";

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

  const handleCommentSubmit = ({ content }:{content: string}) => {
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
          <div className="p-6 pb-4">
            <div className="flex space-x-3">
              <Avatar className="size-10 ring-2 ring-primary/10">
                <AvatarImage
                  src={post.user.profile_photo_path}
                  alt={post.user.name}
                />
                <AvatarFallback className="bg-primary/10 text-primary font-semibold uppercase">
                  {post.user.name
                    ?.split(" ")
                    .map((chunk) => chunk[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2">
                  <h3 className="font-semibold text-sm">{post.user.name}</h3>
                  <span className="text-muted-foreground text-sm">
                    @{post.user.username}
                  </span>
                  <span className="text-muted-foreground text-sm">·</span>
                  <span className="text-muted-foreground text-sm">
                    {formatDistanceToNow(post.created_at, {
                      addSuffix: true,
                    })}
                  </span>
                </div>
                <p className="my-4 text-sm leading-relaxed">{post.content}</p>
                {post.images && post.images?.length > 0 && (
                  <div className="max-h-76 overflow-hidden h-fit">
                    <Image
                      src={
                        `${process.env.NEXT_PUBLIC_API_BASE_URL}${post.images[0].path}` ||
                        ""
                      }
                      alt={`post ${post.id} image`}
                      width={200}
                      height={200}
                      className="h-full object-contain"
                    />
                  </div>
                )}

                {/* Post Actions */}
                {/*<div className="flex items-center justify-start gap-2 mt-4 max-w-md">
									<ShareButton />
								</div>*/}
              </div>
            </div>
          </div>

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
