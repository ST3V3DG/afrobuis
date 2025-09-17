"use server";

import { ForgotPasswordFormData } from "@/components/forgot-password-form";
import { LoginFormData } from "@/components/login-form";
import {
  CreateUserFormData,
  UpdateUserFormData,
} from "@/components/users-form";
import { VerifyEmailFormData } from "@/components/verify-email-form";
import { apiClient } from "@/lib/axios";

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
  console.log(response);
  return response.data;
}

export async function getAuthUser() {
  const response = await apiClient.get("/v1/auth/me");
  return response.data;
}

export async function verifyEmail(data: VerifyEmailFormData) {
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
