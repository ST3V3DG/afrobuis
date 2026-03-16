import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Header } from "@/components/header";
import { Loader } from "@/components/loader";
import { MobileNav } from "@/components/mobile-nav";
import { Sidebar } from "@/components/sidebar";
import { UserPostsList } from "@/components/user-posts-list";
import { UserProfile, UserProfileSkeleton } from "@/components/user-profile";
import { getAuthUser, getUser } from "@/server/user";
import { MainStructure } from "@/components/main-structure";

export default async function ProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const authUser = await getAuthUser();

  if (!authUser) {
    notFound();
  }

  const { id } = await params;

  const user = await getUser(Number(id));

  if (!user) {
    notFound();
  }

  return (
    <MainStructure activeLink="profile" user={authUser}>
      <div className="col-span-full lg:col-span-2 lg:col-start-2 lg:col-end-4 border-x overflow-hidden row-start-1">
        {/* Header */}
        <Header title="Profile" />

        {/* Profile */}
        <div className="p-4">
          <Suspense fallback={<UserProfileSkeleton />}>
            <UserProfile user={user} />
          </Suspense>
        </div>

        {/* Posts */}
        <Suspense fallback={<Loader size="md" />}>
          <UserPostsList user={user} />
        </Suspense>
      </div>
    </MainStructure>
  );
}
