"use server";

import { cookies } from "next/headers";
import { apiClient } from "@/lib/axios";
import type {
	CreateUserFormData,
	EmailVerificationFormData,
	ForgotPasswordFormData,
	LoginFormData,
	Post,
	ResetPasswordFormData,
	UpdateUserFormData,
	User,
} from "@/lib/types";

export async function registerUser(data: CreateUserFormData) {
	try {
		const response = await apiClient.post("/api/v1/auth/register", data);
		return response.data;
	} catch (error: any) {
		console.log(error.message);
		throw new Error(error.message);
	}
}

export async function updateUser(
	data: UpdateUserFormData,
): Promise<User | null> {
	try {
		const cookieStore = (await cookies()) as any;
		const token = cookieStore.get("token")?.value;

		const updateData = { ...data };
		if (!updateData.password) {
			delete updateData.password;
			delete updateData.password_confirmation;
		}
		const response = await apiClient.put(`/api/v1/profile`, updateData, {
			headers: {
				Authorization: `Bearer ${token}`,
			},
		});
		return response.data.data.data;
	} catch (error: any) {
		console.log(error.message);
		throw new Error(error.message);
	}
}

export async function login(data: LoginFormData) {
	try {
		const response = await apiClient.post("/api/v1/auth/login", data);

		if (response.data.status === "success") {
			((await cookies()) as any).set({
				name: "token",
				value: response.data.data.access_token,
				path: "/",
				sameSite: "lax",
				secure: process.env.NODE_ENV === "production",
				httpOnly: true,
			});
		}

		return response.data;
	} catch (error: any) {
		console.log(error.message);
		throw new Error(error.message);
	}
}

export async function logout() {
	const cookieStore = await cookies();
	try {
		const token = cookieStore.get("token")?.value;
		const response = await apiClient.post("/api/v1/auth/logout", null, {
			headers: {
				Authorization: `Bearer ${token}`,
			},
		});
		(cookieStore as any).delete("token");
		return response.data;
	} catch (error: any) {
		console.log(error.message);
		(cookieStore as any).delete("token");
		throw new Error(error.message);
	}
}

export async function getAuthUser(): Promise<User | null> {
	try {
		const cookieStore = await cookies();
		const token = cookieStore.get("token")?.value;
		if (!token) {
			return null;
		}
		const response = await apiClient.get("/api/v1/auth/me", {
			headers: {
				Authorization: `Bearer ${token}`,
			},
		});
		return response.data.data.user;
	} catch (error: any) {
		console.log(error.message);
		throw new Error(error.message);
	}
}

export async function verifyEmail(data: EmailVerificationFormData) {
	try {
		const response = await apiClient.post("/api/v1/auth/verify", data);
		return response.data;
	} catch (error: any) {
		console.log(error.message);
		throw new Error(error.message);
	}
}

export async function forgotPassword(data: ForgotPasswordFormData) {
	try {
		const response = await apiClient.post(
			"/api/v1/auth/forgot-password",
			data,
		);
		return response.data;
	} catch (error: any) {
		console.log(error.message);
		throw new Error(error.message);
	}
}

export async function resetPassword({
	data,
	email,
}: {
	data: ResetPasswordFormData;
	email: string;
}) {
	try {
		const response = await apiClient.post("/api/v1/auth/reset-password", {
			...data,
			email,
		});
		return response.data;
	} catch (error: any) {
		console.log(error.message);
		throw new Error(error.message);
	}
}

export async function getUserPosts({
	user_id,
}: {
	user_id?: number;
}): Promise<Post[] | null> {
	if (!user_id) {
		return null;
	}
	try {
		const cookieStore = await cookies();
		const token = cookieStore.get("token")?.value;
		if (!token) {
			return null;
		}
		const response = await apiClient.get(`/api/v1/users/${user_id}/posts`, {
			headers: {
				Authorization: `Bearer ${token}`,
			},
		});

		return response.data.data.data;
	} catch (error: any) {
		console.log(error.message);
		throw new Error(error.message);
	}
}
