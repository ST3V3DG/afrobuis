"use server"

import { apiClient } from "@/lib/axios";
import { type AddCommentType } from "@/lib/types";
import { cookies } from "next/headers";

export async function getPostComments(post_id: number) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;
    if (!token) {
      throw new Error('Authentication required: No token found');
    }
    const response = await apiClient.get(`/v1/annonces/${post_id}/comments`,        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );
    
    return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
}

export async function addComment(data: AddCommentType) {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get('token')?.value;
    const response = await apiClient.post(`/v1/annonces/${data.post_id}/comments`,
            data,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );
      return response.data;
  } catch (error) {
    console.log(error);
    throw error;
  }
}
