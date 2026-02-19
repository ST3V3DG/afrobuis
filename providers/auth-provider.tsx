"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { type ReactNode, useEffect, useState } from "react";
import { AuthContext } from "@/context/auth-context";
import type { LoginFormData, User } from "@/lib/types";
import {
	getAuthUser,
	login as loginUser,
	logout as logoutUser,
} from "@/server/user";

export function AuthProvider({ children }: { children: ReactNode }) {
	const queryClient = useQueryClient();
	const [user, setUser] = useState<User | null>(null);
	const router = useRouter();

	const { data: authUser, isLoading: isAuthUserLoading } = useQuery({
		queryKey: ["auth"],
		queryFn: getAuthUser,
	});

	useEffect(() => {
		setUser(authUser ?? null);
	}, [authUser]);

	useEffect(() => {
		if (!isAuthUserLoading && !authUser) {
			router.push("/login");
		}
	}, [isAuthUserLoading, authUser, router]);

	const { mutateAsync: loginMutation, isPending: isLoginPending } =
		useMutation({
			mutationFn: loginUser,
			onSuccess: (data) => {
				const loggedInUser = data.user;
				setUser(loggedInUser);
				queryClient.setQueryData(["auth"], loggedInUser);
			},
		});

	const { mutateAsync: logoutMutation, isPending: isLogoutPending } =
		useMutation({
			mutationFn: logoutUser,
			onSuccess: () => {
				setUser(null);
				queryClient.setQueryData(["auth"], null);
			},
		});

	const login = async (data: LoginFormData) => {
		await loginMutation(data);
	};

	const logout = async () => {
		await logoutMutation();
	};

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
				/>{" "}
			</div>
		);
	}

	return (
		<AuthContext.Provider
			value={{
				user,
				login,
				logout,
				isLoading: isLoginPending || isLogoutPending,
			}}
		>
			{children}
		</AuthContext.Provider>
	);
}
