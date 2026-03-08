import { redirect } from "next/navigation";
import { Suspense } from "react";
import { Header } from "@/components/header";
import { Loader } from "@/components/loader";
import { MobileNav } from "@/components/mobile-nav";
import { Sidebar } from "@/components/sidebar";
import { UserPostsList } from "@/components/user-posts-list";
import { UserProfile } from "@/components/user-profile";
import { getAuthUser, getUser } from "@/server/user";

export default async function ProfilePage({
	params,
}: {
	params: Promise<{ id: string }>;
}) {
	const authUser = await getAuthUser();

	if (!authUser) {
		redirect("/auth/login");
	}

	const { id } = await params;

	const user = await getUser({ user_id: Number(id) });

	if (!user) {
		redirect("/404");
	}

	return (
		<div className="min-h-screen bg-background">
			<div className="flex max-w-7xl mx-auto">
				{/* Sidebar - Hidden on mobile */}
				<div className="hidden lg:block w-64 shrink-0 h-screen sticky top-0">
					<Sidebar user={authUser} />
				</div>

				{/* Main Content */}
				<div className="flex-1 border-x overflow-hidden">
					{/* Header */}
					<Header title="Profile" />

					{/* Profile */}
					<div className="p-4">
						<Suspense fallback={<Loader size="md" />}>
							<UserProfile user={user} />
						</Suspense>
					</div>

					{/* Posts */}

					<Suspense fallback={<Loader size="md" />}>
						<UserPostsList user={user} />
					</Suspense>
				</div>

				{/* Right Panel - Hidden on mobile and tablet */}
				<div className="hidden xl:block w-80 p-4 h-screen sticky top-0 overflow-y-scroll">
					<div className="space-y-4">
						{/* Additional profile info or suggestions could go here */}
					</div>
				</div>
			</div>

			{/* Mobile Navigation */}
			<div className="lg:hidden">
				<MobileNav activeLink="profile" user_id={authUser.id} />
			</div>
		</div>
	);
}
