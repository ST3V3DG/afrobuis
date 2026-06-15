"use client";

import { DrawerDialog } from "@/components/drawer-dialog";
import { useState } from "react";
import { CopyButton } from "./copy-button";
import { Input } from "./ui/input";

export function ContactButton({
  phone,
  email,
  address,
}: {
  phone: string;
  email?: string;
  address?: string;
}) {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <DrawerDialog
      isOpen={isOpen}
      onOpenChange={() => setIsOpen(!isOpen)}
      buttonText="Edit Profile"
      buttonClasses="bg-primary hover:bg-primary/90 text-primary-foreground rounded-xs cursor-pointer"
      title="Edit profile"
    >
      <div className="flex items-center">
        <span className="grow">Tel: {phone}</span>
        <CopyButton value={phone} />
      </div>
      {email && (
        <div className="flex items-center">
          <span className="grow">Email: {email}</span>
          <CopyButton value={email} />
        </div>
      )}
      {address && (
        <div className="flex items-center">
          <span className="grow">Address: {address}</span>
          <CopyButton value={address} />
        </div>
      )}
    </DrawerDialog>
  );
}
