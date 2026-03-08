"use server";

import { cookies } from "next/headers";
import { apiClient } from "@/lib/axios";
import type { AddCommentType, Comment } from "@/lib/types";
import { getAuthUser } from "./user";

export async function getPostComments(post_id: number) {
	const authUser = await getAuthUser();

	if (!authUser) {
		throw new Error("Authentication required: No user found");
	}

	try {
		const cookieStore = (await cookies()) as any;
		const token = cookieStore.get("token")?.value;
		if (!token) {
			throw new Error("Authentication required: No token found");
		}
		const response = await apiClient.get(
			`/api/v1/annonces/${post_id}/comments`,
			{
				headers: {
					Authorization: `Bearer ${token}`,
				},
			},
		);
		return response.data.data.data.data;
	} catch (error: any) {
		console.log(error.response.data.message);
		throw new Error(error.response.data.message);
	}
}

export async function addComment(data: AddCommentType) {
	const authUser = await getAuthUser();

	if (!authUser) {
		throw new Error("Authentication required: No user found");
	}

	try {
		const cookieStore = (await cookies()) as any;
		const token = cookieStore.get("token")?.value;
		const response = await apiClient.post(
			`/api/v1/annonces/${data.post_id}/comments`,
			data,
			{
				headers: {
					Authorization: `Bearer ${token}`,
				},
			},
		);
		return response.data;
	} catch (error: any) {
		console.log(error.response.data.message);
		throw new Error(error.response.data.message);
	}
}
