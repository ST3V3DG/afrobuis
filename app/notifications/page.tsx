import { redirect } from "next/navigation";
import { Header } from "@/components/header";
import { MainStructure } from "@/components/main-structure";
import { MobileNav } from "@/components/mobile-nav";
import { NotificationsList } from "@/components/notifications-list";
import { getAuthUser } from "@/server/user";

export default async function NotificationsPage() {
	const authUser = await getAuthUser();

	if (!authUser) {
		redirect("/");
	}

	return (
		<MainStructure user={authUser}>
			<div className="col-span-full lg:col-span-2 lg:col-start-2 lg:col-end-4 lg:py-4 overflow-x-hidden row-start-1">
				<div className="grid lg:grid-rows-[auto_1fr_auto] grid-rows-[auto_1fr_auto] grid-cols-1 lg:border lg:rounded-lg min-h-full">
					<Header title="Notifications" />
					<NotificationsList />

					{/* Mobile Navigation */}
					<div className="lg:hidden">
						<MobileNav
							activeLink={"notifications"}
							user_id={authUser.id}
						/>
					</div>
				</div>
			</div>
		</MainStructure>
	);
}
