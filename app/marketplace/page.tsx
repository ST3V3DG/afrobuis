import { notFound } from "next/navigation";
import { MainStructure } from "@/components/main-structure";
import { MarketplaceFeed } from "@/components/marketplace-feed";
import { MobileNav } from "@/components/mobile-nav";
import { getPosts } from "@/server/post";
import { getAuthUser } from "@/server/user";

export default async function MarketplacePage() {
  const authUser = await getAuthUser();

  if (!authUser) {
    notFound();
  }

  const posts = await getPosts("annonce_marketplace");

  return (
    <MainStructure activeLink="marketplace" user={authUser}>
      <MarketplaceFeed posts={posts} />
    </MainStructure>
  );
}
