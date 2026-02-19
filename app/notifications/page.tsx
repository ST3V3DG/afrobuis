import Image from "next/image";
import { Header } from "@/components/header";
import { MobileNav } from "@/components/mobile-nav";
import { NotificationsList } from "@/components/notifications-list";
import { Sidebar } from "@/components/sidebar";
import { ThemeToggle } from "@/components/theme-toggle";

export default function NotificationsPage() {
	return (
		<div className="min-h-screen bg-background">
			<div className="flex max-w-7xl mx-auto">
				{/* Sidebar - Hidden on mobile */}
				<div className="hidden lg:block w-64 shrink-0 h-screen sticky top-0">
					<Sidebar />
				</div>

				{/* Main Content */}
				<div className="flex-1 border-x overflow-hidden">
					{/* Header */}
					<Header title="Notifications" />

					{/* Notifications */}
					<NotificationsList />
				</div>

				{/* Right Panel - Hidden on mobile and tablet */}
				<div className="hidden xl:block w-80 p-4 h-screen sticky top-0 overflow-y-scroll">
					<div className="space-y-4">
						{/* Notification settings or filters could go here */}
					</div>
				</div>
			</div>

			{/* Mobile Navigation */}
			<div className="lg:hidden">
				<MobileNav activeLink="notifications" />
			</div>
		</div>
	);
}
