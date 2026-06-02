"use client";

import { useRouter } from "next/navigation";
import { useActionState, useEffect } from "react";
import { toast } from "sonner";
import { SubmitButton } from "@/components/submit-button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { createMarketplacePostAction } from "@/server/post";

const initialState = {
	status: "",
	message: "",
	errors: null,
};

export function MarketplacePostForm() {
	const router = useRouter();
	const [state, formAction] = useActionState(
		createMarketplacePostAction,
		initialState as any,
	);

	useEffect(() => {
		if (state.status === "success") {
			toast.success("Success!", { description: state.message });
			router.refresh();
		} else if (state.status === "error" && state.message && !state.errors) {
			toast.error("Operation failed!", { description: state.message });
		}
	}, [state, router]);

	return (
		<form action={formAction} className="space-y-4 px-6 lg:px-0">
			<div className="space-y-2 **:rounded-xs">
				<Label htmlFor="title">Title *</Label>
				<Input
					id="title"
					name="title"
					placeholder="Product name"
					required
				/>
				{state.errors?.title && (
					<p className="text-sm text-destructive">
						{state.errors.title[0]}
					</p>
				)}
			</div>

			<div className="space-y-2 **:rounded-xs">
				<Label htmlFor="content">Description *</Label>
				<Textarea
					id="content"
					name="content"
					placeholder="Describe your product..."
					required
				/>
				{state.errors?.content && (
					<p className="text-sm text-destructive">
						{state.errors.content[0]}
					</p>
				)}
			</div>

			<div className="grid grid-cols-2 gap-4">
				<div className="space-y-2 **:rounded-xs">
					<Label htmlFor="unit_price">Price</Label>
					<Input
						id="unit_price"
						name="unit_price"
						type="number"
						inputMode="numeric"
						step="0.01"
						placeholder="0.00"
					/>
				</div>
				<div className="space-y-2 **:rounded-xs">
					<Label htmlFor="currency">Currency</Label>
					<Input
						id="currency"
						name="currency"
						placeholder="RUB"
						defaultValue="RUB"
					/>
				</div>
			</div>

			<div className="space-y-2 **:rounded-xs">
				<Label htmlFor="location">Location</Label>
				<Input
					id="location"
					name="location"
					placeholder="City, Country"
				/>
			</div>

			<div className="space-y-2 **:rounded-xs">
				<Label htmlFor="images">Images</Label>
				<Input
					id="images"
					name="images"
					type="file"
					// multiple
					accept="image/*"
				/>
			</div>

			<SubmitButton className="mb-4">Add Post</SubmitButton>
		</form>
	);
}
