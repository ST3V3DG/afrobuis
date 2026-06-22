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
		<div className="bg-background lg:px-4 h-screen">
			<div className="grid grid-cols-4 grid-rows-1 max-w-6xl mx-auto gap-4 h-screen">
				{/* Sidebar - Hidden on mobile */}
				<div className="hidden lg:block h-screen sticky top-0 row-start-1 col-span-1 py-4">
					<Sidebar user={user} />
				</div>

				{/* Main Feed */}
				{children}

				{/* Right Panel - Hidden on mobile and tablet */}
				<div className="hidden lg:block h-screen sticky top-0 overflow-y-scroll row-start-1 col-span-1 py-4">
					<RightPanel />
				</div>
			</div>
		</div>
	);
}
