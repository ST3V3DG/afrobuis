"use client";

import { Plus } from "lucide-react";
import { useState } from "react";
import { Composer } from "@/components/composer";
import { DrawerDialog } from "@/components/drawer-dialog";
import { Button } from "@/components/ui/button";
import type { User } from "@/lib/types";

export function NewPostBar({ user }: { user: User }) {
	const [isOpen, setIsOpen] = useState<boolean>(false);

	return (
		<DrawerDialog
			buttonTrigger={
        <Button
          size="lg"
					variant="ghost"
					className="grow rounded-full cursor-pointer p-0 hover:bg-transparent dark:hover:bg-transparent"
				>
					<div className="rounded-full grow text-muted-foreground text-sm text-start bg-muted h-10 flex items-center px-4">
						What's up ?
					</div>
					<div className="size-10 rounded-full bg-primary flex justify-center items-center">
						<Plus className="size-4 stroke-white" />
					</div>
				</Button>
			}
			title="New Post"
			isOpen={isOpen}
			onOpenChange={() => setIsOpen(!isOpen)}
		>
			<Composer placeholder="What's new?" action="add_post" user={user} />
		</DrawerDialog>
	);
}
