"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { apiClient } from "@/lib/axios";
import type { AddPostType, Post, PostType } from "@/lib/types";
import { getAuthUser } from "@/server/user";

export async function getPosts(
	post_type: PostType = "annonce_job",
): Promise<Post[]> {
	const authUser = await getAuthUser();

	if (!authUser) {
		throw new Error("Authentication required: No user found");
	}

	try {
		const cookieStore = await cookies();
		const token = cookieStore.get("token")?.value;

		if (!token) {
			throw new Error("Authentication token not found");
		}

		const response = await apiClient.get(
			`/api/v1/annonces?post_type=${post_type}`,
			{
				headers: {
					Authorization: `Bearer ${token}`,
				},
			},
		);

		return response.data.data.data.data as Post[];
	} catch (error: any) {
		console.error(error.response.data.message);
		throw new Error(error.response.data.message);
	}
}

export async function addPost(data: AddPostType) {
	const authUser = await getAuthUser();

	if (!authUser) {
		throw new Error("Authentication required: No user found");
	}

	try {
		const cookieStore = await cookies();
		const token = cookieStore.get("token")?.value;

		if (!token) {
			throw new Error("Authentication token not found");
		}

		const formData = new FormData();
		formData.append("user_id", String(data.user_id));
		formData.append("title", data.title || "Post");
		formData.append("content", data.content);
		formData.append("location", String(data.location));
		formData.append("post_type", String(data.post_type));

		const response = await apiClient
			.post("/api/v1/annonces", formData, {
				headers: {
					Authorization: `Bearer ${token}`,
				},
			})
			.then(async (response) => {
				const imagesData = new FormData();

				if (data.images) {
					for (let i = 0; i < data.images.length; i++) {
						imagesData.append("images[]", data.images[i]);
					}

					await apiClient.post(
						`/api/v1/posts/${response.data.data.data.id}/images`,
						imagesData,
						{
							headers: {
								Authorization: `Bearer ${token}`,
							},
						},
					);
				}

				revalidatePath("/");
				revalidatePath("/jobs");
				revalidatePath("/marketplace");

				return response;
			});

		return response.data;
	} catch (error: any) {
		console.log(error.response.data.message);
		throw new Error(error.response.data.message);
	}
}

export async function getPost(post_id: number) {
	const authUser = await getAuthUser();

	if (!authUser) {
		throw new Error("Authentication required: No user found");
	}

	try {
		const cookieStore = await cookies();
		const token = cookieStore.get("token")?.value;

		if (!token) {
			throw new Error("Authentication token not found");
		}

		const response = await apiClient.get(`/api/v1/annonces/${post_id}`, {
			headers: {
				Authorization: `Bearer ${token}`,
			},
		});

		return response.data.data.data as Post;
	} catch (error: any) {
		console.error(error.response.data.message);
		throw new Error(error.response.data.message);
	}
}
