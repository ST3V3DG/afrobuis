import { notFound } from "next/navigation";
import { MainStructure } from "@/components/main-structure";
import { PostDetails } from "@/components/post-details";
import { getPost } from "@/server/post";
import { getAuthUser } from "@/server/user";

export default async function MarketplacePostDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const authUser = await getAuthUser();

  if (!authUser) {
    notFound();
  }

  const { id } = await params;

  const post = await getPost(Number(id));

  if (!post) {
    notFound();
  }

  return (
    <MainStructure activeLink="marketplace" user={authUser}>
      {/* Marketplace Feed */}
      <PostDetails post={post} />
    </MainStructure>
  );
}
