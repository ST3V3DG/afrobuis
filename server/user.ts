"use server";

import { cookies } from "next/headers";
import { cache } from "react";
import { apiClient } from "@/lib/axios";
import {
	loginSchema,
	registerSchema,
	updateProfileSchema,
} from "@/lib/schemas";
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
	const authUser = await getAuthUser();

	if (!authUser) {
		throw new Error("Authentication required: No user found");
	}

	try {
		const response = await apiClient.post("/api/v1/auth/register", data);
		return response.data;
	} catch (error: any) {
		console.log(error.response.data.message);
		throw new Error(error.response.data.message);
	}
}

export async function updateUser(
	data: UpdateUserFormData,
): Promise<User | null> {
	const authUser = await getAuthUser();

	if (!authUser) {
		throw new Error("Authentication required: No user found");
	}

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
		console.log(error.response.data.message);
		throw new Error(error.response.data.message);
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
		console.log(error.response.data.message);
		throw new Error(error.response.data.message);
	}
}

export async function loginAction(
	_prevState: any,

	formData: FormData,
): Promise<{ status: string; message: string; data?: any; errors?: any }> {
	const validatedFields = loginSchema.safeParse(
		Object.fromEntries(formData.entries()),
	);

	if (!validatedFields.success) {
		return {
			status: "error",

			message: "Invalid form data.",

			errors: validatedFields.error.flatten().fieldErrors,
		};
	}

	const { email, password } = validatedFields.data;

	try {
		const response = await login({ email, password });

		if (response.status === "success") {
			return {
				status: "success",

				message: "User logged in successfully.",

				data: response.data,
			};
		}

		return {
			status: "error",

			message: response.data || "Invalid credentials.",
		};
	} catch (error: any) {
		return {
			status: "error",

			message:
				error.message ||
				"Oops! Something went wrong. Try again please.",
		};
	}
}

export async function registerUserAction(
	_prevState: any,
	formData: FormData,
): Promise<{ status: string; message: string; data?: any; errors?: any }> {
	const validatedFields = registerSchema.safeParse(
		Object.fromEntries(formData.entries()),
	);

	if (!validatedFields.success) {
		return {
			status: "error",
			message: "Invalid form data.",
			errors: validatedFields.error.flatten().fieldErrors,
		};
	}

	try {
		const response = await registerUser(
			validatedFields.data as CreateUserFormData,
		);
		if (response.status === "success") {
			return {
				status: "success",
				message: "User created successfully.",
				data: response.data,
			};
		}
		return {
			status: "error",
			message: response.message || "Registration failed.",
		};
	} catch (error: any) {
		return {
			status: "error",
			message:
				error.message ||
				"Oops! Something went wrong. Try again please.",
		};
	}
}

export async function updateUserAction(
	_prevState: any,

	formData: FormData,
): Promise<{ status: string; message: string; data?: any; errors?: any }> {
	const authUser = await getAuthUser();

	if (!authUser) {
		throw new Error("Authentication required: No user found");
	}

	const validatedFields = updateProfileSchema.safeParse(
		Object.fromEntries(formData.entries()),
	);

	if (!validatedFields.success) {
		return {
			status: "error",

			message: "Invalid form data.",

			errors: validatedFields.error.flatten().fieldErrors,
		};
	}

	try {
		const updatedUser = await updateUser(validatedFields.data);

		if (updatedUser) {
			return {
				status: "success",

				message: "User updated successfully.",

				data: updatedUser,
			};
		}

		return {
			status: "error",

			message: "Update failed.",
		};
	} catch (error: any) {
		return {
			status: "error",

			message:
				error.message ||
				"Oops! Something went wrong. Try again please.",
		};
	}
}

export async function logoutAction(
	_prevState: any,
): Promise<{ status: string; message: string }> {
	const authUser = await getAuthUser();

	if (!authUser) {
		throw new Error("Authentication required: No user found");
	}

	try {
		const response = await logout();
		if (response.status === "success") {
			return {
				status: "success",
				message: "Logged out successfully.",
			};
		}
		return {
			status: "error",
			message: response.message || "Logout process failed.",
		};
	} catch (error: any) {
		return {
			status: "error",
			message:
				error.message ||
				"Oops! Something went wrong. Try again please.",
		};
	}
}

export async function logout() {
	const authUser = await getAuthUser();

	if (!authUser) {
		throw new Error("Authentication required: No user found");
	}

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
		console.log(error.response.data.message);
		(cookieStore as any).delete("token");
		throw new Error(error.response.data.message);
	}
}

export const getAuthUser = cache(async (): Promise<User | null> => {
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
		if (error.response?.data?.message) {
			console.log(error.response.data.message);
		}
		return null;
	}
});

export async function verifyEmail(data: EmailVerificationFormData) {
	const authUser = await getAuthUser();

	if (!authUser) {
		throw new Error("Authentication required: No user found");
	}

	try {
		const response = await apiClient.post("/api/v1/auth/verify", data);
		return response.data;
	} catch (error: any) {
		console.log(error.response.data.message);
		throw new Error(error.response.data.message);
	}
}

export async function forgotPassword(data: ForgotPasswordFormData) {
	const authUser = await getAuthUser();

	if (!authUser) {
		throw new Error("Authentication required: No user found");
	}

	try {
		const response = await apiClient.post(
			"/api/v1/auth/forgot-password",
			data,
		);
		return response.data;
	} catch (error: any) {
		console.log(error.response.data.message);
		throw new Error(error.response.data.message);
	}
}

export async function resetPassword({
	data,
	email,
}: {
	data: ResetPasswordFormData;
	email: string;
}) {
	const authUser = await getAuthUser();

	if (!authUser) {
		throw new Error("Authentication required: No user found");
	}

	try {
		const response = await apiClient.post("/api/v1/auth/reset-password", {
			...data,
			email,
		});
		return response.data;
	} catch (error: any) {
		console.log(error.response.data.message);
		throw new Error(error.response.data.message);
	}
}

export async function getUserPosts({
	user_id,
}: {
	user_id?: number;
}): Promise<Post[] | null> {
	const authUser = await getAuthUser();

	if (!authUser) {
		throw new Error("Authentication required: No user found");
	}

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
		console.log(error.response.data.message);
		throw new Error(error.response.data.message);
	}
}

export async function getUser({
	user_id,
}: {
	user_id?: number;
}): Promise<User | null> {
	const authUser = await getAuthUser();

	if (!authUser) {
		throw new Error("Authentication required: No user found");
	}

	if (!user_id) {
		return null;
	}
	try {
		const cookieStore = await cookies();
		const token = cookieStore.get("token")?.value;
		if (!token) {
			return null;
		}
		const response = await apiClient.get(`/api/v1/users/${user_id}`, {
			headers: {
				Authorization: `Bearer ${token}`,
			},
		});

		return response.data.data.data;
	} catch (error: any) {
		console.log(error.response.data.message);
		throw new Error(error.response.data.message);
	}
}
