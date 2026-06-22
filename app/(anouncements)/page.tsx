import { redirect } from "next/navigation";
import { Feed } from "@/components/feed";
import { MainStructure } from "@/components/main-structure";
import { getPosts } from "@/server/post";
import { getAuthUser } from "@/server/user";

export default async function HomePage() {
	const authUser = await getAuthUser();

	if (!authUser) {
		redirect("/");
	}

	const posts = await getPosts("annonce_globale");

	return (
		<MainStructure user={authUser}>
			<Feed
				activeLink="announcements"
				post_type="annonce_globale"
				title="Announcements"
				initialPosts={posts}
				user={authUser}
			/>
		</MainStructure>
	);
}
