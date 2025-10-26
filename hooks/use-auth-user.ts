"use client"

import { getAuthUser } from "@/server/user"
import { useQuery } from "@tanstack/react-query"

export function useAuthUser() {
    const authUserQuery = useQuery({
        queryKey: ['auth'],
        queryFn: async () => {
            const response = await getAuthUser();
            return response;
        }
    });

    return {
        user: authUserQuery.data ?? null,
        isLoading: authUserQuery.isLoading,
        isError: authUserQuery.isError,
        error: authUserQuery.error,
    };
}