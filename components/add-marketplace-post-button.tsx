"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { DrawerDialog } from "@/components/drawer-dialog";
import { cn } from "@/lib/utils";

export function AddMarketplacePostButton({className}: {className?: string}) {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  return (
    <DrawerDialog
      isOpen={isOpen}
      onOpenChange={() => setIsOpen(!isOpen)}
      buttonText={<Plus />}
      buttonClasses={cn("bg-primary hover:bg-primary/90 text-primary-foreground rounded-xs cursor-pointer", className)}
      title="Add a product"
    >
      <p>Add a product</p>
    </DrawerDialog>
  );
}
