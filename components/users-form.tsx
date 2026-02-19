"use client";

import { useMutation } from "@tanstack/react-query";
import type { AxiosError } from "axios";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader } from "@/components/loader";
import { PasswordField } from "@/components/password-field";
import { UserForm } from "@/components/user-form";
import type {
	CreateUserFormData,
	UpdateUserFormData,
	UserFormProps,
} from "@/lib/types";
import { registerUser, updateUser } from "@/server/user";

function FormFields({ operation }: { operation: "create" | "update" }) {
	return (
		<>
			<UserForm.Input
				name="name"
				label="Name:"
				placeholder="Enter your full name"
				validators={{
					onSubmit: ({ value }: { value: string }) =>
						!value
							? "The name field is required"
							: value.length < 4
								? "The name field should have minimum 4 characters"
								: undefined,
				}}
			/>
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
			<UserForm.Input
				name="phone"
				label="Phone:"
				placeholder="Enter your phone number"
			/>
			<UserForm.Input
				name="adresse"
				label="Address:"
				placeholder="Enter your address"
			/>
			<UserForm.Textarea
				name="bio"
				label="Bio:"
				placeholder="Tell us a little bit about yourself"
			/>
			<PasswordField
				name="password"
				label="Password:"
				placeholder="Enter a password"
				validators={{
					onSubmit: ({ value }: { value: string }) =>
						!value && operation === "create"
							? "The password field is required"
							: value && value.length < 8
								? "The password must be at least 8 characters"
								: undefined,
				}}
			/>
			<PasswordField
				name="password_confirmation"
				label="Password confirmation:"
				placeholder="Confirm your password"
				validators={{
					onChangeListenTo: ["password"],
					onChange: ({
						value,
						fieldApi,
					}: {
						value: string;
						fieldApi: any;
					}) => {
						const password =
							fieldApi.form.getFieldValue("password");
						if (value !== password) {
							return "Passwords do not match";
						}
						return undefined;
					},
				}}
			/>
		</>
	);
}

export function UsersForm({ data, operation }: UserFormProps) {
	const router = useRouter();

	const createMutation = useMutation({
		mutationFn: (data: CreateUserFormData) => registerUser(data),
		onSuccess: (response) => {
			if (response.status === "success") {
				toast.success("Success!", {
					description: "User created successfully.",
				});
				document.cookie = `user_id=${response.data.user_id}`;
				router.push("/email-verification");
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

	const updateMutation = useMutation({
		mutationFn: (data: UpdateUserFormData) => updateUser(data),
		onSuccess: () => {
			toast.success("Success!", {
				description: "User updated successfully.",
			});
		},
		onError: (error: AxiosError<{ message: string }>) => {
			toast.error("Operation failed", {
				description: error.response?.data?.message,
			});
		},
	});

	const handleCreateSubmit = (values: CreateUserFormData) => {
		createMutation.mutate(values);
	};

	const handleUpdateSubmit = (values: UpdateUserFormData) => {
		if (data) {
			updateMutation.mutate({
				...values,
				id: String(data.id),
			});
		}
	};

	if (operation === "create") {
		return (
			<UserForm variant="register" onSubmit={handleCreateSubmit}>
				<FormFields operation="create" />
				<UserForm.Submit disabled={createMutation.isPending}>
					{createMutation.isPending ? (
						<Loader size="sm" />
					) : (
						"Create Account"
					)}
				</UserForm.Submit>
			</UserForm>
		);
	}

	if (operation === "update") {
		return (
			<UserForm
				variant="update"
				onSubmit={handleUpdateSubmit}
				defaultValues={
					data
						? {
								name: data.name,
								email: data.email,
								phone: data.phone,
								adresse: data.adresse,
								bio: data.bio,
							}
						: undefined
				}
			>
				<FormFields operation="update" />
				<UserForm.Submit disabled={updateMutation.isPending}>
					{updateMutation.isPending ? (
						<Loader size="sm" />
					) : (
						"Update Account"
					)}
				</UserForm.Submit>
			</UserForm>
		);
	}

	return null;
}
