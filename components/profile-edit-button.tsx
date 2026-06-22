"use client";

import { useState } from "react";
import { DrawerDialog } from "@/components/drawer-dialog";
import { UsersForm } from "@/components/users-form";
import type { User } from "@/lib/types";

export function ProfileEditButton({ user }: { user: User }) {
	const [isOpen, setIsOpen] = useState<boolean>(false);
	return (
		<DrawerDialog
			isOpen={isOpen}
			onOpenChange={() => setIsOpen(!isOpen)}
			buttonText="Edit Profile"
			buttonClasses="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full cursor-pointer"
			title="Edit profile"
		>
			<UsersForm operation="update" data={user} />
		</DrawerDialog>
	);
}
