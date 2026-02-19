"use client";

import { useMutation } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import {
	useRouter,
	// import {
	//   useRouter,
	//   useSearchParams
} from "next/navigation";
// } from "next/navigation";
import { toast } from "sonner";
import { Loader } from "@/components/loader";
import { UserForm } from "@/components/user-form";
import type { LoginFormData } from "@/lib/types";
import { login } from "@/server/user";
import { useUserStore } from "@/state/user-store";
import { PasswordField } from "./password-field";

export function LoginForm() {
	// const searchParams = useSearchParams();
	// const returnTo = searchParams.get("returnTo") || "/";
	const router = useRouter();
	const { setUser } = useUserStore();

	const loginMutation = useMutation({
		mutationFn: (data: LoginFormData) => login(data),
		onSuccess: (response) => {
			if (response.status === "success") {
				setUser(response.data.user);
				toast.success("Success!", {
					description: "User logged in successfully.",
				});
				// router.push(String(returnTo));
				router.push("/");
			} else {
				toast.error("Login failed", {
					description: response.message || "Invalid credentials.",
				});
			}
		},
		onError: (error: AxiosError<{ message: string }>) => {
			toast.error("Operation failed!", {
				description:
					error.message ||
					"Oops! Something went wrong. Try again please.",
			});
		},
	});

	return (
		<UserForm
			variant="login"
			onSubmit={(data) => loginMutation.mutate(data)}
		>
			<UserForm.Input
				name="email"
				label="Email:"
				type="email"
				placeholder="Enter your email address"
				validators={{
					onSubmit: ({ value }: { value: string }) =>
						!value
							? "The email field is required"
							: !/\S+@\S+\.\S+/.test(value)
								? "Enter a valid email"
								: undefined,
				}}
			/>
			<PasswordField
				name="password"
				label="Password:"
				placeholder="Enter your password"
				showForgotPasswordLink={true}
				validators={{
					onSubmit: ({ value }: { value: string }) =>
						!value ? "The password field is required" : undefined,
				}}
			/>
			<UserForm.Submit disabled={loginMutation.isPending}>
				{loginMutation.isPending ? <Loader size="sm" /> : "Sign In"}
			</UserForm.Submit>
		</UserForm>
	);
}
