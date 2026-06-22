"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { apiClient } from "@/lib/axios";
import type { AddPostType, Post, PostType } from "@/lib/types";
import { getAuthUser } from "@/server/user";

export async function getPosts(
	post_type: PostType = "annonce_job",
	search?: string,
	categoryId?: number,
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

		const params = new URLSearchParams({ post_type });
		if (search?.trim()) {
			params.append("search", search.trim());
		}
		if (categoryId) {
			params.append("category_id", String(categoryId));
		}

		const response = await apiClient.get(
			`/api/v1/annonces?${params.toString()}`,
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

		if (data.unit_price) {
			formData.append("unit_price", String(data.unit_price));
		}
		if (data.currency) {
			formData.append("currency", data.currency);
		}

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

export async function createMarketplacePostAction(
	_prevState: any,
	formData: FormData,
): Promise<{ status: string; message: string; errors?: any }> {
	const title = formData.get("title") as string;
	const content = formData.get("content") as string;
	const location = formData.get("location") as string;
	const unit_price = formData.get("unit_price") as string;
	const currency = formData.get("currency") as string;
	const images = formData.getAll("images") as unknown as FileList;

	console.log(title, content, location, unit_price, currency, images);

	if (!title?.trim()) {
		return {
			status: "error",
			message: "Title is required",
			errors: { title: ["Title is required"] },
		};
	}

	if (!content?.trim()) {
		return {
			status: "error",
			message: "Content is required",
			errors: { content: ["Content is required"] },
		};
	}

	const authUser = await getAuthUser();
	if (!authUser) {
		return { status: "error", message: "Authentication required" };
	}

	try {
		await addPost({
			user_id: authUser.id,
			title: title.trim(),
			content: content.trim(),
			location: location?.trim() || "",
			post_type: "annonce_marketplace",
			unit_price: unit_price ? parseFloat(unit_price) : undefined,
			currency: currency || "XOF",
			images: images?.length > 0 ? images : undefined,
		});
		return { status: "success", message: "Post created successfully!" };
	} catch (error: any) {
		return {
			status: "error",
			message:
				error.message || "Failed to create post. Please try again.",
		};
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
