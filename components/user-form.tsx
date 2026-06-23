"use client";

import { useForm } from "@tanstack/react-form";
import { createContext, type ReactNode, useContext } from "react";
import { Button } from "@/components/ui/button";
import { Input as UiInput } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea as UiTextarea } from "@/components/ui/textarea";
import type {
	CreateUserFormData,
	LoginFormData,
	UpdateUserFormData,
} from "@/lib/types";

// --- 1. Context Definition ---
const FormContext = createContext<any>(null);

export const useUserFormContext = () => {
	const context = useContext(FormContext);
	if (!context) {
		throw new Error(
			"UserForm.* component must be rendered as a child of UserForm component",
		);
	}
	return context;
};

// --- 2. Prop Types ---
type FormVariant = "login" | "register" | "update";

type UserFormProps = {
	children: ReactNode;
} & (
	| {
			variant: "login";
			onSubmit: (values: LoginFormData) => void;
			defaultValues?: Partial<LoginFormData>;
	  }
	| {
			variant: "register";
			onSubmit: (values: CreateUserFormData) => void;
			defaultValues?: Partial<CreateUserFormData>;
	  }
	| {
			variant: "update";
			onSubmit: (values: UpdateUserFormData) => void;
			defaultValues?: Partial<UpdateUserFormData>;
	  }
);

// --- Helper for initial values ---
function getInitialValues(variant: FormVariant) {
	switch (variant) {
		case "login":
			return { email: "", password: "" };
		case "register":
			return {
				name: "",
				email: "",
				phone: "",
				adresse: "",
				bio: "",
				password: "",
				password_confirmation: "",
			};
		case "update":
			return { id: "", name: "", email: "", bio: "" };
		default:
			return {};
	}
}

// --- 3. Compound Components ---

// Input Component
type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
	name: string;
	label?: string;
	type?: string;
	validators?: any;
};

function InputComponent({
	name,
	label,
	type = "text",
	validators,
	...rest
}: InputProps) {
	const form = useUserFormContext();

	return (
		<form.Field
			name={name as any}
			validators={validators}
			children={(field: any) => (
				<div className="space-y-2">
					{label && (
						<Label htmlFor={field.name} className="text-foreground">
							{label}
						</Label>
					)}
					<UiInput
						id={field.name}
						name={field.name}
						value={field.state.value as string}
						onBlur={field.handleBlur}
						onChange={(event) =>
							field.handleChange(event.target.value)
						}
						type={type}
						className={`bg-background border-input text-foreground placeholder:text-muted-foreground rounded-lg ${
							field.state.meta.isTouched &&
							field.state.meta.errors.length > 0
								? "border-destructive"
								: ""
						}`}
						{...rest}
					/>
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

// Textarea Component
type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
	name: string;
	label?: string;
	validators?: any;
};

function TextareaComponent({
	name,
	label,
	validators,
	...rest
}: TextareaProps) {
	const form = useUserFormContext();

	return (
		<form.Field
			name={name as any}
			validators={validators}
			children={(field: any) => (
				<div className="space-y-2">
					{label && (
						<Label htmlFor={field.name} className="text-foreground">
							{label}
						</Label>
					)}
					<UiTextarea
						id={field.name}
						name={field.name}
						value={field.state.value as string}
						onBlur={field.handleBlur}
						onChange={(event) =>
							field.handleChange(event.target.value)
						}
						className={`bg-background border-input text-foreground placeholder:text-muted-foreground rounded-lg ${
							field.state.meta.isTouched &&
							field.state.meta.errors.length > 0
								? "border-destructive"
								: ""
						}`}
						{...rest}
					/>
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

// Submit Component
type SubmitProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
	children: ReactNode;
};

function SubmitComponent({ children, ...rest }: SubmitProps) {
	const form = useUserFormContext();
	return (
		<Button
			type="submit"
			disabled={form.state.isSubmitting}
			className="w-full bg-primary hover:bg-primary/90 text-primary-foreground cursor-pointer rounded-full"
			{...rest}
		>
			{form.state.isSubmitting ? "Submitting..." : children}
		</Button>
	);
}

// --- 4. Main UserForm Component ---
export function UserForm(props: UserFormProps) {
	const { variant, onSubmit, children, defaultValues } = props;

	const form = useForm({
		defaultValues: defaultValues || getInitialValues(variant),
		onSubmit: ({ value }) => onSubmit(value as any),
	});

	return (
		<FormContext.Provider value={form}>
			<form
				onSubmit={(event) => {
					event.preventDefault();
					event.stopPropagation();
					form.handleSubmit();
				}}
				className="space-y-4"
			>
				{children}
			</form>
		</FormContext.Provider>
	);
}

// --- 5. Attach Compound Components ---
UserForm.Input = InputComponent;
UserForm.Textarea = TextareaComponent;
UserForm.Submit = SubmitComponent;
