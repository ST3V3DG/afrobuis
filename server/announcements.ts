"use server";

import { apiClient } from "@/lib/axios";

export async function getAnnouncements() {
  const response = await apiClient.get("/v1/annonces");
  return response.data;
}

export async function addAnnouncement( data: {
    title: string;
    content: string;
    post_type: string;
    tag: Number[]
}) {
  const response = await apiClient.post("/v1/annonces");
  return response.data;
}
