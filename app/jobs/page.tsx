import { notFound } from "next/navigation";
import { Feed } from "@/components/feed";
import { MainStructure } from "@/components/main-structure";
import { getAuthUser } from "@/server/user";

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
