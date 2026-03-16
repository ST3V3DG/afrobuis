import { notFound } from "next/navigation";
import { Feed } from "@/components/feed";
import { MainStructure } from "@/components/main-structure";
import { getAuthUser } from "@/server/user";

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
