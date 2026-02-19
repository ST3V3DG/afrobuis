"use server";

import { cookies } from "next/headers";
import { apiClient } from "@/lib/axios";
import type { AddPostType, Post } from "@/lib/types";

export async function getPosts(): Promise<Post[] | null> {
	try {
		const cookieStore = await cookies();
		const token = cookieStore.get("token")?.value;

		if (!token) {
			throw new Error("Authentication token not found");
		}

		const response = await apiClient.get("/api/v1/annonces", {
			headers: {
				Authorization: `Bearer ${token}`,
			},
		});

		return response.data.data.data.data;
	} catch (error: any) {
		console.log(error.message);
		throw new Error(error.message);
	}
}

export async function addPost(data: AddPostType) {
	try {
		const cookieStore = await cookies();
		const token = cookieStore.get("token")?.value;

		if (!token) {
			throw new Error("Authentication token not found");
		}

		const response = await apiClient.post(
			"/api/v1/annonces",
			{
				...data,
<<<<<<< HEAD
				latitude: 4.091063471438287,
				longitude: 9.670224274566474,
=======
				// latitude: 4.091063471438287,
				// longitude: 9.670224274566474,
>>>>>>> e258777 (feat: notifications)
			},
			{
				headers: {
					Authorization: `Bearer ${token}`,
				},
			},
		);

		return response.data;
	} catch (error: any) {
		console.log(error.message);
		throw new Error(error.message);
	}
}
