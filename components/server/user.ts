import { apiClient } from "@/lib/axios";

export async function registerUser(data: {
  name: string;
  email: string;
  phone: string;
  adresse: string;
  password: string;
  password_confirmation: string;
}) {
  const response = await apiClient.post("/v1/auth/register", data);
  return response.data;
}

export async function updateUser(data: {
  id: string;
  name: string;
  email: string;
  password?: string;
  password_confirmation?: string;
}) {
  const updateData = { ...data };
  if (!updateData.password) {
    delete updateData.password;
    delete updateData.password_confirmation;
  }
  const response = await apiClient.put(`/v1/auth/users/${data.id}`, updateData);
  return response.data;
}

export async function Login(data: {
  email: string;
  password: string;
}) {
  const credentials = { ...data };
  const response = await apiClient.post(`/v1/auth/login`, credentials);
  return response.data;
}
