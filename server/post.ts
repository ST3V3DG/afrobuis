"use server";

import {type AddPostType } from "@/lib/types";
import { apiClient } from "@/lib/axios";
import { cookies } from "next/headers";

export async function getPosts() {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;

  if (!token) {
    throw new Error('Authentication token not found');
  }

  const response = await apiClient.get("/v1/annonces", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
}

export async function addPost(data: AddPostType) {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;
  
  if (!token) {
    throw new Error('Authentication token not found');
  }
  
  const response = await apiClient.post("/v1/annonces", data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  
  return response.data;
}