import { z } from "zod";

export const loginSchema = z.object({
	email: z.string().email({ message: "Please enter a valid email address." }),
	password: z.string().min(1, { message: "Password is required." }),
});

export const registerSchema = z
	.object({
		name: z
			.string()
			.min(4, { message: "Name must be at least 4 characters long." }),
		email: z
			.string()
			.email({ message: "Please enter a valid email address." }),
		phone: z.string().optional(),
		adresse: z.string().optional(),
		bio: z.string().optional(),
		password: z.string().min(8, {
			message: "Password must be at least 8 characters long.",
		}),
		password_confirmation: z.string(),
	})
	.refine((data) => data.password === data.password_confirmation, {
		message: "Passwords don't match",
		path: ["password_confirmation"], // path of error
	});

export const updateProfileSchema = z
	.object({
		id: z.string(),
		name: z
			.string()
			.min(4, { message: "Name must be at least 4 characters long." }),
		email: z
			.string()
			.email({ message: "Please enter a valid email address." }),
		phone: z.string().optional(),
		adresse: z.string().optional(),
		bio: z.string().optional(),
		password: z
			.string()
			.min(8, { message: "Password must be at least 8 characters long." })
			.optional()
			.or(z.literal("")),
		password_confirmation: z.string().optional(),
	})
	.refine(
		(data) => {
			if (data.password && data.password_confirmation) {
				return data.password === data.password_confirmation;
			}
			if (!data.password && !data.password_confirmation) {
				return true;
			}
			return true;
		},
		{
			message: "Passwords don't match",
			path: ["password_confirmation"],
		},
	);
