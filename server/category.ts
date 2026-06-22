"use server";

import { cookies } from "next/headers";
import { apiClient } from "@/lib/axios";
import type { Category } from "@/lib/types";
import { getAuthUser } from "./user";

export type GetCategoriesResponse = {
	status: string;
	data: Category[];
};

export async function getCategories() {
	const authUser = await getAuthUser();

	if (!authUser) {
		throw new Error("Authentication required: No user found");
	}

	try {
		const cookieStore = (await cookies()) as any;
		const _token = cookieStore.get("token")?.value;
		const response = await apiClient.get(`/api/v1/categories`);

		return response.data;
	} catch (error: any) {
		console.log(error.response.data.message);
		throw new Error(error.response.data.message);
	}
}
