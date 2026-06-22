import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { Header } from "@/components/header";
import { Loader } from "@/components/loader";
import { MainStructure } from "@/components/main-structure";
import { MobileNav } from "@/components/mobile-nav";
import { UserPostsList } from "@/components/user-posts-list";
import { UserProfile, UserProfileSkeleton } from "@/components/user-profile";
import { getAuthUser, getUser } from "@/server/user";

export default async function ProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const authUser = await getAuthUser();

  if (!authUser) {
    redirect("/");
  }

  const { id } = await params;

  const user = await getUser(Number(id));

  if (!user) {
    notFound();
  }

  return (
    <MainStructure user={authUser}>
      <div className="col-span-full lg:col-span-2 lg:col-start-2 lg:col-end-4 border-x overflow-x-hidden overflow-y-scroll row-start-1">
        <div className="grid lg:grid-rows-[auto_1fr] grid-rows-[auto_1fr_auto] grid-cols-1 lg:border lg:rounded-lg h-screen">
          {/* Header */}
          <Header title="Profile" />

          {/* Profile */}
          <div className="p-4 overflow-x-hidden overflow-y-scroll">
            <Suspense fallback={<UserProfileSkeleton />}>
              <UserProfile user={user} />
            </Suspense>
          {/* Posts */}
          <Suspense fallback={<Loader size="md" />}>
            <UserPostsList user={user} />
          </Suspense>
          </div>
          
				{/* Mobile Navigation */}
        <div className="lg:hidden">
          <MobileNav activeLink={"profile"} user_id={user.id} />
        </div>

        </div>
      </div>
    </MainStructure>
  );
}
