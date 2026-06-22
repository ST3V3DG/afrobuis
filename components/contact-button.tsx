"use client";

import { useState } from "react";
import { DrawerDialog } from "@/components/drawer-dialog";
import { cn } from "@/lib/utils";
import { CopyButton } from "./copy-button";

export function ContactButton({
	phone,
	email,
	address,
	className,
}: {
	phone: string;
	email?: string;
	address?: string;
	className?: string;
}) {
	const [isOpen, setIsOpen] = useState<boolean>(false);

	return (
		<DrawerDialog
			isOpen={isOpen}
			onOpenChange={() => setIsOpen(!isOpen)}
			buttonText="Contact"
			buttonClasses={cn(
				"bg-primary hover:bg-primary/90 text-primary-foreground rounded-full cursor-pointer",
				className,
			)}
			title="Contact"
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
