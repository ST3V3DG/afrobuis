"use client";

import { Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useState } from "react";
import { toast } from "sonner";
import { SubmitButton } from "@/components/submit-button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { loginAction } from "@/server/user";
import { useAuthStore } from "@/state/user-store";

const initialState = {
	status: "",
	message: "",
	errors: null,
};

export function LoginForm() {
	const router = useRouter();
	const [state, formAction] = useActionState(
		loginAction,
		initialState as any,
	);
	const [showPassword, setShowPassword] = useState(false);
	const setUser = useAuthStore((state) => state.setUser);
	const setToken = useAuthStore((state) => state.setToken);

	useEffect(() => {
		if (state.status === "success") {
			toast.success("Success!", {
				description: state.message,
			});
			setUser(state.data.user);
			setToken(state.data.access_token);
			router.push("/");
		} else if (state.status === "error" && state.message && !state.errors) {
			// Only show toast if it's not a validation error
			toast.error("Login failed", {
				description: state.message,
			});
		}
	}, [state, router, setUser, setToken]);

	return (
		<form action={formAction} className="space-y-4">
			<div className="space-y-2">
				<Label htmlFor="email" className="text-foreground">
					Email:
				</Label>
				<Input
					id="email"
					name="email"
					type="email"
					placeholder="Enter your email address"
					className="bg-background border-input text-foreground placeholder:text-muted-foreground rounded-xs"
				/>
				{state.errors?.email && (
					<p className="text-sm text-destructive">
						{state.errors.email[0]}
					</p>
				)}
			</div>

			<div className="space-y-2">
				<div className="flex items-center justify-between">
					<Label htmlFor="password" className="text-foreground">
						Password:
					</Label>
					<Link
						href="/forgot-password"
						className="text-sm text-primary hover:text-primary/80 hover:underline"
					>
						Forgot password?
					</Link>
				</div>
				<div className="relative w-full">
					<Input
						id="password"
						name="password"
						type={showPassword ? "text" : "password"}
						placeholder="Enter your password"
						className="bg-background border-input text-foreground placeholder:text-muted-foreground pr-10 rounded-xs"
					/>
					<button
						type="button"
						className="flex absolute inset-y-0 right-0 items-center px-3 hover:cursor-pointer text-muted-foreground hover:text-foreground"
						onClick={() => setShowPassword(!showPassword)}
					>
						{showPassword ? (
							<EyeOff className="size-4" />
						) : (
							<Eye className="size-4" />
						)}
					</button>
				</div>
				{state.errors?.password && (
					<p className="text-sm text-destructive">
						{state.errors.password[0]}
					</p>
				)}
			</div>

			<SubmitButton>Sign In</SubmitButton>
		</form>
	);
}
