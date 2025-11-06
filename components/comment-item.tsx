"use client";

import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  // Heart,
  MessageCircle,
  MoreHorizontal,
  ImageIcon,
  Smile,
} from "lucide-react";
import { AddCommentType, CommentItemProps, Comment } from "@/lib/types";
import CommentButton from "./comment-button";
import Loader from "./loader";
import { addComment } from "@/server/comment";
import { useUserStore } from "@/state/use-store";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { toast } from "sonner";

export function CommentItem({ comment }: CommentItemProps) {
  // const [isLiked, setIsLiked] = useState<boolean>(comment.isLiked);
  // const [likes, setLikes] = useState<Number>(comment.likes);
  // const [showActions, setShowActions] = useState<boolean>(false);
  const [showReplyInput, setShowReplyInput] = useState<boolean>(false);
  const [showReplies, setShowReplies] = useState<boolean>(false);
  const [replyText, setReplyText] = useState<string>("");
  const [replyFocused, setReplyFocused] = useState<boolean>(false);
  const { user } = useUserStore();
  const queryClient = useQueryClient();

  const commentMutation = useMutation({
    mutationFn: addComment,
    onSuccess: (response) => {
      if (response.status === "success") {
        toast.success("Success !", {
          description: "Reply added successfully !",
        });
      }

      const newReply = response?.data.data;

      queryClient.setQueryData(
        ["post-comments", comment.post_id],
        (old: any) => {
          if (!old) return old;

          const newComments = old.data.data.data.map((com: Comment) => {
            if (com.id === comment.id) {
              return {
                ...com,
                replies: [...com.replies, newReply],
              };
            }
            return com;
          });

          return {
            ...old,
            data: {
              ...old.data,
              data: {
                ...old.data.data,
                data: newComments,
              },
            },
          };
        },
      );

      setReplyText("");
      setShowReplyInput(false);
      setShowReplies(true);
      setReplyFocused(false);
    },
    onError: (error: AxiosError<{ message: string }>) => {
      toast.error("Operation failed !", {
        description:
          error.message || "Oops ! Something went wrong. Try again please.",
      });
    },
  });

  // const handleLike = () => {
  //   setIsLiked(!isLiked);
  //   setLikes(isLiked ? Number(likes) - 1 : Number(likes) + 1);
  // };

  function handleReply() {
    setShowReplyInput(!showReplyInput);
    if (!showReplyInput) {
      setTimeout(() => {
        const textarea = document.querySelector(
          `#reply-${comment.id}`,
        ) as HTMLTextAreaElement;
        textarea?.focus();
      }, 100);
    }
  }

  const handleSubmitReply = async () => {
    if (!replyText.trim()) return;
    commentMutation.mutate({
      post_id: Number(comment.post_id),
      parent_id: Number(comment.id),
      content: replyText.trim(),
    });
  };

  // const handleLikeReply = (replyId: Number) => {
  //   // This needs to be updated to modify the cache as well
  // };

  const replyCharacterCount = replyText?.length;
  const maxCharacters = 280;
  const isReplyOverLimit = replyCharacterCount > maxCharacters;

  return (
    <div
      className="p-6 hover:bg-muted/30 group"
      // onMouseEnter={() => setShowActions(true)}
      // onMouseLeave={() => setShowActions(false)}
      // onFocus={() => setShowActions(true)}
      // onBlur={() => setShowActions(false)}
      // tabIndex={0}
      // role="article"
    >
      <div className="flex space-x-3">
        <Avatar className="size-10 ring-2 ring-border group-hover:ring-primary/20">
          <AvatarImage
            src={comment.user.profile_photo_url || "/placeholder.svg"}
            alt={comment.user.name}
          />
          <AvatarFallback className="bg-muted text-muted-foreground font-semibold">
            {comment.user.name.charAt(0).toUpperCase()}
          </AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2">
            <h4 className="font-semibold text-sm hover:underline cursor-pointer">
              {comment.user.name}
            </h4>
            <span className="text-muted-foreground text-sm">
              {comment.user.username}
            </span>
            <span className="text-muted-foreground text-sm">·</span>
            <span className="text-muted-foreground text-sm">
              {comment.created_at.slice(0, 10)}
            </span>
            {/*{showActions && (*/}
            <Button
              variant="ghost"
              size="sm"
              className="ml-auto p-1 h-auto opacity-0 group-hover:opacity-100 hover:bg-muted cursor-pointer rounded-xs"
            >
              <MoreHorizontal className="size-4 text-muted-foreground" />
            </Button>
            {/*)}*/}
          </div>
          <p className="mt-2 text-sm leading-relaxed">{comment.content}</p>

          {/* Comment Actions */}
          <div className="flex items-center space-x-2 mt-3">
            <CommentButton
              onClick={handleReply}
              count={comment.replies?.length}
            />
          </div>

          {/* Show Replies Toggle */}
          {comment.replies?.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowReplies(!showReplies)}
              className="mt-3 text-primary hover:text-primary/80 hover:bg-primary/10 text-sm font-medium cursor-pointer p-4 rounded-xs"
            >
              {showReplies ? "Hide" : "Show"} {comment.replies?.length}{" "}
              {comment.replies?.length === 1 ? "reply" : "replies"}
            </Button>
          )}

          {/* Enhanced Replies List */}
          {showReplies && (
            <div className="mt-4 space-y-4 animate-in slide-in-from-top-2 duration-200">
              {comment.replies.map((reply, index) => (
                <div
                  key={String(reply.id)}
                  className="flex space-x-3 animate-in slide-in-from-left-2 duration-300"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <Avatar className="size-7 ring-1 ring-border">
                    <AvatarImage
                      src={reply.user.profile_photo_url || "/placeholder.svg"}
                      alt={reply.user.name}
                    />
                    <AvatarFallback className="text-xs bg-muted text-muted-foreground font-semibold">
                      {reply.user.name.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2">
                      <h5 className="font-semibold text-xs hover:underline cursor-pointer">
                        {reply.user.name}
                      </h5>
                      <span className="text-muted-foreground text-xs">
                        {reply.user.username}
                      </span>
                      <span className="text-muted-foreground text-xs">·</span>
                      <span className="text-muted-foreground text-xs">
                        {reply.created_at.slice(0, 10)}
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed">
                      {reply.content}
                    </p>

                    {/* Reply Actions */}
                    <div className="flex items-center space-x-4 mt-2">
                      <CommentButton
                        // post={}
                        onClick={handleReply}
                        className="text-muted-foreground hover:text-primary hover:bg-primary/10 group/reply-action cursor-pointer p-4 rounded-xs"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
          
                    {/* Enhanced Reply Input */}
                    {showReplyInput && (
                      <div className="mt-4 animate-in slide-in-from-top-2 duration-200">
                        <div className="flex space-x-3">
                          <Avatar className="size-8 ring-2 ring-primary/20">
                            <AvatarImage
                              src={user?.profile_photo_url || "/placeholder.svg"}
                              alt={user?.name}
                            />
                            <AvatarFallback className="text-xs bg-primary text-primary-foreground font-semibold">
                              {user?.name?.charAt(0)?.toUpperCase() ?? ""}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div
                              className={`relative ${replyFocused ? "ring-0 ring-primary/20 rounded-xs" : ""}`}
                            >
                              <Textarea
                                id={`reply-${comment.id}`}
                                placeholder={`Reply to ${comment.user.name}`}
                                value={replyText}
                                onChange={(e) => setReplyText(e.target.value)}
                                onFocus={() => setReplyFocused(true)}
                                onBlur={() => setReplyFocused(false)}
                                className={`min-h-[80px] resize-none rounded-xs text-sm border-none p-3 ${replyFocused ? "bg-muted/30" : "bg-muted/10"}`}
                                maxLength={maxCharacters + 50}
                                disabled={commentMutation.isPending}
                              />
          
                              {/* Character count for reply */}
                              {(replyFocused || replyText?.length > 0) && (
                                <div
                                  className={`absolute bottom-2 right-2 text-xs ${
                                    isReplyOverLimit
                                      ? "text-red-500"
                                      : replyCharacterCount > maxCharacters * 0.8
                                        ? "text-yellow-500"
                                        : "text-muted-foreground"
                                  }`}
                                >
                                  {replyCharacterCount}/{maxCharacters}
                                </div>
                              )}
                            </div>
          
                            <div
                              className={`flex justify-between items-center mt-3 ${
                                replyFocused ? "opacity-100" : "opacity-70"
                              }`}
                            >
                              <div className="flex items-center space-x-1">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="size-7 p-0 text-primary hover:bg-primary/10 cursor-pointer"
                                  disabled={commentMutation.isPending}
                                >
                                  <ImageIcon className="size-4" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  className="size-7 p-0 text-primary hover:bg-primary/10 cursor-pointer"
                                  disabled={commentMutation.isPending}
                                >
                                  <Smile className="size-4" />
                                </Button>
                              </div>
          
                              <div className="flex space-x-2">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => {
                                    setShowReplyInput(false);
                                    setReplyText("");
                                    setReplyFocused(false);
                                  }}
                                  disabled={commentMutation.isPending}
                                  className="text-muted-foreground hover:text-foreground rounded-xs cursor-pointer"
                                >
                                  Cancel
                                </Button>
                                <Button
                                  size="sm"
                                  onClick={handleSubmitReply}
                                  disabled={
                                    !replyText.trim() ||
                                    commentMutation.isPending ||
                                    isReplyOverLimit
                                  }
                                  className={`px-4 font-semibold rounded-xs cursor-pointer ${
                                    replyText.trim() && !isReplyOverLimit
                                      ? "bg-primary hover:bg-primary/90 text-white disabled:text-primary-foreground shadow-md hover:shadow-lg cursor-pointer"
                                      : "bg-muted text-muted-foreground cursor-not-allowed"
                                  }`}
                                >
                                  {commentMutation.isPending ? (
                                    <Loader size="sm" />
                                  ) : (
                                    "Reply"
                                  )}
                                </Button>
                              </div>
                            </div>
          
                            {/* Error message for reply character limit */}
                            {isReplyOverLimit && (
                              <div className="mt-2 text-sm text-red-500 animate-in slide-in-from-top-1 duration-200">
                                Your reply is too long. Please keep it under{" "}
                                {maxCharacters} characters.
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
        </div>
      </div>
    </div>
  );
}
