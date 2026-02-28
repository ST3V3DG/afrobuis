"use client";

import { Image } from "lucide-react";
import {
  type Dispatch,
  type FormEvent,
  type SetStateAction,
  useRef,
} from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function ImageButton({
  setImages,
}: {
  setImages: Dispatch<SetStateAction<FileList | null>>;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  function handleImagesSelection() {
    inputRef.current?.click();
  }

  function handleImagesUpload(event: FormEvent<HTMLInputElement>) {
    setImages(event.currentTarget.files);
  }
  return (
    <>
      <Button
        variant="ghost"
        size="sm"
        type="button"
        className="text-muted-foreground hover:text-foreground cursor-pointer rounded-xs"
        aria-label="Add image"
        title="Add image"
        onClick={handleImagesSelection}
      >
        <Image className="size-5" aria-hidden="true" />
      </Button>
      <Input
        hidden
        type="file"
        // name="images[]"
        // multiple
        accept="images/*,.png,.jpg,.jpeg,.webp"
        ref={inputRef}
        onChange={(event) => handleImagesUpload(event)}
      />
    </>
  );
}
