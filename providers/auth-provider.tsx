"use client";

import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { type ReactNode, useEffect } from "react";
import { AuthContext } from "@/context/auth-context";
import type { User } from "@/lib/types";
import { getAuthUser } from "@/server/user";
import { useAuthStore } from "@/state/user-store";

export function AuthProvider({ children }: { children: ReactNode }) {
	const user = useAuthStore((state) => state.user);
	const setUser = useAuthStore((state) => state.setUser);
	const router = useRouter();

	const { data: authUser, isLoading: isAuthUserLoading } = useQuery({
		queryKey: ["auth"],
		queryFn: getAuthUser,
	});

	useEffect(() => {
		setUser((authUser as User) ?? null);
	}, [authUser, setUser]);

	useEffect(() => {
		if (!isAuthUserLoading && !authUser) {
			router.push("/login");
		}
	}, [isAuthUserLoading, authUser, router]);

	if (isAuthUserLoading) {
		return (
			<div className="h-screen grid place-content-center">
				<Image
					src={"/images/full-logo.png"}
					priority={true}
					alt={`${process.env.NEXT_PUBLIC_APP_NAME} logo`}
					width={400}
					height={200}
					className="scale-70 animate-pulse"
				/>
			</div>
		);
	}

	return (
		<AuthContext.Provider
			value={{
				user,
				isLoading: isAuthUserLoading,
			}}
		>
			{children}
		</AuthContext.Provider>
	);
}
