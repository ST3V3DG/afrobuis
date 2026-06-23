"use client";

import type { MouseEventHandler, ReactNode } from "react";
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
import { cn } from "@/lib/utils";

export function DrawerDialog({
  buttonText,
  buttonClasses,
  buttonVariant,
  buttonSize,
  children,
  description,
  isOpen,
  onOpenChange,
  onClick,
  title,
  buttonTrigger,
}: {
  buttonText?: string | ReactNode;
  buttonClasses?: string;
  buttonVariant?: "ghost" | "default" | "link" | "secondary" | "outline";
  buttonSize?: "default" | "icon" | "sm" | "lg" | null;
  children: ReactNode;
  description?: string;
  isOpen: boolean;
  onOpenChange?: () => void;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  title?: string;
  buttonTrigger?: ReactNode;
  }) {
  const trigger = buttonTrigger ?? (
    <Button className={cn("rounded-full", buttonClasses)}
      variant={buttonVariant}
      size={buttonSize}
      onClick={onClick ? onClick : undefined}
      suppressHydrationWarning
    >
      {buttonText}
    </Button>
  );
  const isDesktop = useMediaQuery("(min-width: 768px)");
  if (isDesktop) {
    return (
      <Dialog open={isOpen} onOpenChange={onOpenChange}>
        <DialogTrigger asChild>
          {trigger}
        </DialogTrigger>
        <DialogContent className="sm:max-w-1/2 bg-background rounded-lg">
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
        {trigger}
      </DrawerTrigger>
      <DrawerContent className="bg-background rounded-lg mx-auto px-6">
        <DrawerHeader className="text-left">
          <DrawerTitle>{title}</DrawerTitle>
          {description && <DrawerDescription>{description}</DrawerDescription>}
        </DrawerHeader>
        {children}
        <DrawerFooter className="pt-4 px-1">
          <DrawerClose asChild>
            <Button className="rounded-full" variant="secondary">
              Cancel
            </Button>
          </DrawerClose>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
