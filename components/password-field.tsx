"use client";

import { Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useUserFormContext } from "@/components/user-form";

type PasswordFieldProps = {
	name: string;
	label: string;
	placeholder: string;
	validators?: any;
	showForgotPasswordLink?: boolean;
};

export function PasswordField({
	name,
	label,
	placeholder,
	validators,
	showForgotPasswordLink = false,
}: PasswordFieldProps) {
	const [showPassword, setShowPassword] = useState(false);
	const form = useUserFormContext();

	return (
		<form.Field
			name={name}
			validators={validators}
			children={(field: any) => (
				<div className="space-y-2">
					<div className="flex items-center justify-between">
						<Label htmlFor={field.name} className="text-foreground">
							{label}
						</Label>
						{showForgotPasswordLink && (
							<Link
								href="/auth/forgot-password"
								className="text-sm text-primary hover:text-primary/80 hover:underline"
							>
								Forgot password?
							</Link>
						)}
					</div>
					<div className="relative w-full">
						<Input
							id={field.name}
							name={field.name}
							type={showPassword ? "text" : "password"}
							value={field.state.value}
							onBlur={field.handleBlur}
							onChange={(event) =>
								field.handleChange(event.target.value)
							}
							placeholder={placeholder}
							className={`bg-background border-input text-foreground placeholder:text-muted-foreground pr-10 rounded-lg ${
								field.state.meta.isTouched &&
								field.state.meta.errors.length > 0
									? "border-destructive"
									: ""
							}`}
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
					{field.state.meta.isTouched &&
					field.state.meta.errors.length > 0 ? (
						<p className="text-sm text-destructive">
							{field.state.meta.errors.join(", ")}
						</p>
					) : null}
				</div>
			)}
		/>
	);
}
