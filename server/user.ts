"use server";

import { cookies } from "next/headers";
import { apiClient } from "@/lib/axios";
import type {
  CreateUserFormData,
  EmailVerificationFormData,
  ForgotPasswordFormData,
  LoginFormData,
  ResetPasswordFormData,
  UpdateUserFormData,
  User,
} from "@/lib/types";

export async function registerUser(data: CreateUserFormData) {
  try {
    const response = await apiClient.post("/v1/auth/register", data);
    return response.data;
  } catch (error: any) {
    console.log(error);
    throw new Error(error.message)
  }
}

export async function updateUser(data: UpdateUserFormData) {
  try {
    const updateData = { ...data };
    if (!updateData.password) {
      delete updateData.password;
      delete updateData.password_confirmation;
    }
    const response = await apiClient.put(
      `/v1/auth/users/${data.id}`,
      updateData
    );
    return response.data;
  } catch (error: any) {
    console.log(error);
    throw new Error(error.message)
  }
}

export async function login(data: LoginFormData) {
  try {
    const response = await apiClient.post("/v1/auth/login", data);
    return response.data;
  } catch (error: any) {
    console.log(error);
    throw new Error(error.message)
  }
}

export async function logout() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;
    const response = await apiClient.post("/v1/auth/logout", null, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data;
  } catch (error: any) {
    console.log(error);
    throw new Error(error.message)
  }
}

export async function getAuthUser(): Promise<User | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("token")?.value;
    if (!token) {
      return null;
    }
    const response = await apiClient.get("/v1/auth/me", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    return response.data.data.user;
  } catch (error: any) {
    console.log(error);
    throw new Error(error.message)
  }
}

export async function verifyEmail(data: EmailVerificationFormData) {
  try {
    const response = await apiClient.post("/v1/auth/verify", data);
    return response.data;
  } catch (error: any) {
    console.log(error);
    throw new Error(error.message)
  }
}

export async function forgotPassword(data: ForgotPasswordFormData) {
  try {
    const response = await apiClient.post("/v1/auth/forgot-password", data);
    return response.data;
  } catch (error: any) {
    console.log(error);
    throw new Error(error.message)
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
    const response = await apiClient.post("/v1/auth/reset-password", {
      ...data,
      email,
    });
    return response.data;
  } catch (error: any) {
    console.log(error);
    throw new Error(error.message)
  }
}