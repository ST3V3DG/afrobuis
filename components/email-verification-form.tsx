"use client";

import { useForm } from "@tanstack/react-form";
import { useMutation } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { Link } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { InputOTPOutlined } from "@/components/input-otp-outline";
import { Loader } from "@/components/loader";
import { Button } from "@/components/ui/button";
import { getCookie } from "@/lib/utils";
import type { EmailVerificationFormData } from "@/lib/types";
import { verifyEmail } from "@/server/user";

export function EmailVerificationForm() {
	const router = useRouter();
	const verifyEmailMutation = useMutation({
		mutationFn: async (data: EmailVerificationFormData) =>
			verifyEmail(data),
		onSuccess: (response) => {
			if (response.status === "success") {
				toast.success("Email verification successful !", {
					description:
						response.message ||
						"Your email is now verified. You will be redirected to the home page.",
				});
				router.push("/");
			} else {
				toast.error("Email verification failed !", {
					description:
						response.message ||
						"Unable to verify your email. Please check the code and try again.",
				});
			}
		},
		onError: (error: AxiosError<{ message: string }>) => {
			toast.error("Operation failed !", {
				description:
					error.response?.data?.message ||
					"Oops! Something went wrong. Please try again.",
			});
		},
	});

	const form = useForm({
		defaultValues: {
			code: "",
		},
		onSubmit: async ({ value }) => {
			verifyEmailMutation.mutate({
				...value,
				user_id: Number(getCookie("user_id")),
			});
		},
	});

	return (
		<form
			onSubmit={(event) => {
				event.preventDefault();
				event.stopPropagation();
				form.handleSubmit();
			}}
			className="space-y-4"
		>
			<form.Field
				name="code"
				validators={{
					onChange: ({ value }) => {
						if (!value) return "The code is required";
						if (value.length < 6)
							return "The code must be at least 6 characters";
						return undefined;
					},
				}}
			>
				{(field) => (
					<div className="space-y-2">
						<InputOTPOutlined
							id={field.name}
							name={field.name}
							value={field.state.value}
							onBlur={field.handleBlur}
							onChange={(value) => field.handleChange(value)}
						/>
						{field.state.meta.errors.length > 0 && (
							<p className="text-sm text-destructive">
								{field.state.meta.errors[0]}
							</p>
						)}
					</div>
				)}
			</form.Field>

			<Button
				type="submit"
				className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-xs cursor-pointer"
				disabled={verifyEmailMutation.isPending}
			>
				{verifyEmailMutation.isPending ? (
					<Loader size="sm" />
				) : (
					"Verify Email"
				)}
			</Button>

			<div className="text-center">
				<Button
					asChild
					variant="link"
					className="text-sm text-muted-foreground hover:text-foreground"
				>
					<Link href="/auth/login">Back to login</Link>
				</Button>
			</div>
		</form>
	);
}
