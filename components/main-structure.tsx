import { AddMarketplacePostButton } from "@/components/add-marketplace-post-button";
import { RightPanel } from "@/components/right-panel";
import { Sidebar } from "@/components/sidebar";
import type { User } from "@/lib/types";

export async function MainStructure({
	children,
	user,
}: {
	children: React.ReactNode;
	user: User;
}) {
	return (
		<div className="bg-background">
			<div className="grid grid-cols-4 grid-rows-1 max-w-7xl mx-auto h-screen">
				{/* Sidebar - Hidden on mobile */}
				<div className="hidden lg:block w-64 h-screen sticky top-0 row-start-1 col-span-1">
					<Sidebar user={user} />
				</div>

				{/* Main Feed */}
				{children}

				{/* Add marketplace post button */}
				<AddMarketplacePostButton className="absolute bottom-24 right-4 shadow-lg" />

				{/* Right Panel - Hidden on mobile and tablet */}
				<div className="hidden lg:block h-screen sticky top-0 overflow-y-scroll row-start-1 col-span-1">
					<RightPanel />
				</div>
			</div>
		</div>
	);
}
