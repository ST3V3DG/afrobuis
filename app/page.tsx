import { notFound } from "next/navigation";
import { Feed } from "@/components/feed";
import { MobileNav } from "@/components/mobile-nav";
import { RightPanel } from "@/components/right-panel";
import { Sidebar } from "@/components/sidebar";
import { getAuthUser } from "@/server/user";
import { MainStructure } from "@/components/main-structure";

export default async function HomePage() {
  const authUser = await getAuthUser();

  if (!authUser) {
    notFound();
  }

  return (
    <MainStructure activeLink="announcements" user={authUser}>
      <Feed />
    </MainStructure>
  );
}
