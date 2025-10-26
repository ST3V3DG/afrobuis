"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";
import dynamic from "next/dynamic";
import { type CommentButtonProps } from "@/lib/types";
import { cn } from "@/lib/utils";

const CommentDialog = dynamic(() =>
  import("./comment-dialog").then((module) => module.CommentDialog),
);

export default function CommentButton({
  post,
  count,
  className,
  onClick,
}: CommentButtonProps) {
  const [showDialog, setShowDialog] = useState<boolean>(false);

  const internalHandleClick = () => {
    setShowDialog(true);
  };

  const clickHandler = onClick ?? internalHandleClick;

  return (
    <>
      <Button
        variant="ghost"
        size="sm"
        onClick={clickHandler}
        className={cn(
          "text-muted-foreground hover:text-primary hover:bg-primary/10 cursor-pointer p-4 rounded-xs",
          className,
        )}
      >
        <MessageCircle className="size-4 mr-0.5" />
        {(count ?? 0) > 0 && (
          <span className="text-xs font-medium">{count}</span>
        )}
      </Button>

      {post && !onClick && (
        <CommentDialog
          open={showDialog}
          onOpenChange={setShowDialog}
          post={post}
        />
      )}
    </>
  );
}
