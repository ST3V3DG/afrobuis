"use server";

import { ForgotPasswordFormData } from "@/components/forgot-password-form";
import { LoginFormData } from "@/components/login-form";
import {
  CreateUserFormData,
  UpdateUserFormData,
} from "@/components/users-form";
import { EmailVerificationFormData } from "@/components/email-verification-form";
import { apiClient } from "@/lib/axios";
import { User } from "@/lib/types";
import { getCookie } from "@/lib/helpers";

export async function registerUser(data: CreateUserFormData) {
  const response = await apiClient.post("/v1/auth/register", data);
  return response.data;
}

export async function updateUser(data: UpdateUserFormData) {
  const updateData = { ...data };
  if (!updateData.password) {
    delete updateData.password;
    delete updateData.password_confirmation;
  }
  const response = await apiClient.put(`/v1/auth/users/${data.id}`, updateData);
  return response.data;
}

export async function login(data: LoginFormData) {
  const response = await apiClient.post("/v1/auth/login", data);
  return response.data;
}

export async function logout() {
  const response = await apiClient.post("/v1/auth/logout");
  return response.data;
}

export async function getAuthUser(token: string): Promise<User> {
  try {
    if (!token) {
      throw new Error("Unauthorized");
    }
    const response = await apiClient.get("/v1/auth/me"
        , {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return response.data.data.user;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

export async function verifyEmail(data: EmailVerificationFormData) {
  const response = await apiClient.post("/v1/auth/verify", data);
  return response.data;
}

export async function forgotPassword(data: ForgotPasswordFormData) {
  const response = await apiClient.post("/v1/auth/forgot-password", data);
  return response.data;
}

export async function resetPassword(data: {
  password: string;
  password_confirmation: string;
  token: string;
  email: string;
}) {
  const response = await apiClient.post("/v1/auth/reset-password", data);
  return response.data;
}
