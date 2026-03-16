import { notFound } from "next/navigation";
import { Feed } from "@/components/feed";
import { MobileNav } from "@/components/mobile-nav";
import { RightPanel } from "@/components/right-panel";
import { Sidebar } from "@/components/sidebar";
import { getAuthUser } from "@/server/user";
import { MainStructure } from "@/components/main-structure";

export default async function JobsPage() {
  const authUser = await getAuthUser();

  if (!authUser) {
    notFound();
  }

  return (
    <MainStructure activeLink="jobs" user={authUser}>
      {/* Main Feed */}
      <Feed post_type="annonce_job" title="Jobs" />
    </MainStructure>
  );
}
