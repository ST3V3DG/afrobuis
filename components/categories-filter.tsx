"use client";

import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import type { Category } from "@/lib/types";
import { getCategories } from "@/server/category";

export function CategoriesFilter({
	onChange,
}: {
	onChange?: (categoryId?: number) => void;
}) {
	const [selectedId, setSelectedId] = useState<number | undefined>();

	const { data, isLoading } = useQuery({
		queryKey: ["categories"],
		queryFn: async () => {
			const response = await getCategories();
			return response.data;
		},
	});

	if (isLoading) {
		return (
			<div className="flex gap-2 overflow-x-scroll w-full scrollbar-none">
				{Array.from({ length: 6 }).map((_, index) => (
					<div
						key={index}
						aria-hidden
						className="bg-gray-500 animate-pulse rounded-full flex-1 h-9"
					/>
				))}
			</div>
		);
	}

	const categories = data ?? [];

	const handleSelect = (id?: number) => {
		setSelectedId(id);
		onChange?.(id);
	};

	return (
		<div className="flex gap-2 overflow-x-scroll w-full scrollbar-none">
			<Button
				onClick={() => handleSelect(undefined)}
				className={`rounded-full border-2 capitalize p-0 bg-transparent text-black dark:text-white hover:text-white hover:border-primary ${
					selectedId === undefined
						? "bg-primary border-primary text-white"
						: "border-white"
				}`}
			>
				<Label className="text-sm py-2 px-4 size-full hover:cursor-pointer font-normal">
					All
				</Label>
			</Button>

			{categories.map((category: Category) => (
				<Button
					key={category.id}
					onClick={() => handleSelect(category.id)}
					className={`rounded-full border-2 capitalize p-0 bg-transparent text-black dark:text-white hover:text-white hover:border-primary ${
						selectedId === category.id
							? "bg-primary border-primary text-white"
							: "border-muted-foreground"
					}`}
				>
					<Label className="text-sm py-2 px-4 size-full hover:cursor-pointer font-normal">
						{category.name}
					</Label>
				</Button>
			))}
		</div>
	);
}
