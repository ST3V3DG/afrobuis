"use client";

import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { useMediaQuery } from "@/hooks/use-media-query";

export function DrawerDialog({
  buttonText,
  buttonClasses,
  buttonVariant,
  buttonSize,
  children,
  description,
  isOpen,
  onOpenChange,
  title,
}: {
  buttonText?: string | ReactNode;
  buttonClasses?: string;
  buttonVariant?: "ghost" | "default" | "link" | "secondary" | "outline";
  buttonSize?: "default" | "icon" | "sm" | "lg" | null;
  children: ReactNode;
  description?: string;
  isOpen: boolean;
  onOpenChange?: () => void;
  title?: string;
}) {
  const isDesktop = useMediaQuery("(min-width: 768px)");
  if (isDesktop) {
    return (
      <Dialog open={isOpen} onOpenChange={onOpenChange}>
        <DialogTrigger asChild>
          <Button
            className={buttonClasses}
            variant={buttonVariant}
            size={buttonSize}
          >
            {buttonText}
          </Button>
        </DialogTrigger>
        <DialogContent className="sm:max-w-[425px] bg-background rounded-xs">
          <DialogHeader>
            <DialogTitle>{title}</DialogTitle>
            {description && (
              <DialogDescription>{description}</DialogDescription>
            )}
          </DialogHeader>
          {children}
        </DialogContent>
      </Dialog>
    );
  }
  return (
    <Drawer open={isOpen} onOpenChange={onOpenChange}>
      <DrawerTrigger asChild>
        <Button
          className={buttonClasses}
          variant={buttonVariant}
          size={buttonSize}
        >
          {buttonText}
        </Button>
      </DrawerTrigger>
      <DrawerContent className="bg-background rounded-xs">
        <DrawerHeader className="text-left">
          <DrawerTitle>{title}</DrawerTitle>
          {description && <DrawerDescription>{description}</DrawerDescription>}
        </DrawerHeader>
        {children}
        <DrawerFooter className="pt-0 px-6">
          <DrawerClose asChild>
            <Button className="rounded-xs" variant="secondary">
              Cancel
            </Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
