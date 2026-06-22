import { redirect } from "next/navigation";
import { Feed } from "@/components/feed";
import { MainStructure } from "@/components/main-structure";
import { getPosts } from "@/server/post";
import { getAuthUser } from "@/server/user";

export default async function JobsPage() {
	const authUser = await getAuthUser();

	if (!authUser) {
		redirect("/");
	}

	const posts = await getPosts("annonce_job");

	return (
		<MainStructure user={authUser}>
			<Feed
				activeLink="jobs"
				post_type="annonce_job"
				title="Jobs"
				initialPosts={posts}
				user={authUser}
			/>
		</MainStructure>
	);
}
