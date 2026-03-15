"use client";

import { useQuery } from "@tanstack/react-query";
import { getAuthUser } from "@/server/user";

export const useAuth = () => {
	const authUserQuery = useQuery({
		queryKey: ["auth-user"],
		queryFn: getAuthUser,
	});

	return { user: authUserQuery.data ?? null };
};
