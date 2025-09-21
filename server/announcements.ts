// "use server";

import { AddPostType } from "@/components/post-composer";
import { apiClient } from "@/lib/axios";
import { getCookie } from "@/lib/helpers";

export async function getAnnouncements() {
  const response = await apiClient.get("/v1/annonces");
  return response.data;
}

export async function addAnnouncement(data: AddPostType) {
  const token = getCookie('token');
  const response = await apiClient.post("/v1/annonces", data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
}
