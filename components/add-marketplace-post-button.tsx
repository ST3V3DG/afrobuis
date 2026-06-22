"use client";

import { Plus } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { DrawerDialog } from "@/components/drawer-dialog";
import { MarketplacePostForm } from "@/components/marketplace-post-form";
import { cn } from "@/lib/utils";

export function AddMarketplacePostButton({
	className,
}: {
	className?: string;
}) {
	const [isOpen, setIsOpen] = useState<boolean>(false);
	const pathname = usePathname();

	if (pathname !== "/marketplace") {
		return null;
	}

	return (
		<DrawerDialog
			isOpen={isOpen}
			onOpenChange={() => setIsOpen(!isOpen)}
			buttonText={<Plus size={5} />}
			buttonClasses={cn(
				"bg-primary hover:bg-primary/90 text-primary-foreground rounded-full size-10 cursor-pointer",
				className,
			)}
			title="Add a product"
		>
			<MarketplacePostForm />
		</DrawerDialog>
	);
}
