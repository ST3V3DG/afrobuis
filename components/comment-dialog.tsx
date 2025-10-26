"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { AlertTriangle } from "lucide-react"
import { CommentItem } from "./comment-item"
import { Comment, CommentDialogProps } from "@/lib/types"
import CommentButton from "./comment-button"
// import LikeButton from "./like-button"
import { useQuery } from "@tanstack/react-query"
import { getPostComments } from "@/server/comment"
// import Loader from "./loader"
import ShareButton from "./share-button"
import CommentComposer from "./comment-composer"
// import RepostButton from "./repost-button"

export function CommentDialog({ open, onOpenChange, post }: CommentDialogProps) {

  const commentsQuery = useQuery({
    queryKey: ['post-comments', post.id],
    queryFn: async () => getPostComments(post.id),
    refetchOnWindowFocus: false,
  });

  // if (commentsQuery.isLoading) {
  //   return <Loader />;
  // }
 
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
              Error: {commentsQuery.error instanceof Error
                ? commentsQuery.error.message
                : "Something went wrong loading comments."}
            </p>
          </div>
        </DialogContent>
      </Dialog>
    );
  }
 
  // if (!commentsQuery.data || commentsQuery.data.length === 0) {
  //   return <div className="text-secondary flex items-center justify-center gap-2"><AlertTriangle /><p>No post available.</p></div>;
  // }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl overflow-y-scroll rounded-xs no-scrollbar max-h-[90vh] p-0 gap-0" aria-describedby="Comments dialog">
        <DialogHeader className="p-6 pb-0">
          <DialogTitle className="sr-only">Post Comments</DialogTitle>
        </DialogHeader>

        <div className="flex flex-col h-full rounded-xs">
          {/* Original Post */}
          <div className="p-6 pb-4">
            <div className="flex space-x-3">
              <Avatar className="size-10 ring-2 ring-primary/10">
                <AvatarImage
                  src={post.user.profile_photo_url || "/placeholder.svg"}
                  alt={post.user.name}
                />
                <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                  {post.user.name.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <div className="flex items-center space-x-2">
                  <h3 className="font-semibold text-sm">{post.user.name}</h3>
                  <span className="text-muted-foreground text-sm">
                    {post.user.username}
                  </span>
                  <span className="text-muted-foreground text-sm">·</span>
                  <span className="text-muted-foreground text-sm">
                    {post.created_at.slice(0, 10)}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed">{post.content}</p>

                {/* Post Actions */}
                <div className="flex items-center justify-start gap-2 mt-4 max-w-md">
                  {/*<CommentButton post={post} count={post.comments.length} />*/}
                  {/* <LikeButton post={post} />
                  <RepostButton post={post} /> */}
                  <ShareButton />
                </div>
              </div>
            </div>
          </div>

          <Separator />

          {/* Enhanced Comment Input */}
          <CommentComposer  post_id={Number(post.id)}/>

          <Separator />

          {/* Comments List */}
          <ScrollArea className="flex-1">
            <div className="divide-y divide-border">
              {commentsQuery.data?.data?.data?.data?.map((comment: Comment, index: Number) => (
                <div
                  key={String(comment.id)}
                  className="animate-in slide-in-from-top-2 duration-300"
                  style={{ animationDelay: `${Number(index) * 50}ms` }}
                >
                  <CommentItem comment={comment} />
                </div>
              ))}
            </div>
          </ScrollArea>
        </div>
      </DialogContent>
    </Dialog>
  );
}