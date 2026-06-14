"use client";

import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "./ui/input";
import { getCategories } from "@/server/category";
import { Category } from "@/lib/types";

const onCategoryChange = (category: string) => {
  console.log(category);
};

export function CategoriesFilter({
  onChange = onCategoryChange,
}: {
  onChange?: (category: string) => void;
}) {
  const { data, isLoading } = useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      const response = await getCategories();
      return response.data;
    },
  });

  if (isLoading) {
    return (
      <div className="flex gap-2">
        <div
          aria-hidden
          className="bg-gray-500 animate-pulse rounded-full flex-1 h-10"
        />
        <div
          aria-hidden
          className="bg-gray-500 animate-pulse rounded-full flex-1 h-10"
        />
        <div
          aria-hidden
          className="bg-gray-500 animate-pulse rounded-full flex-1 h-10"
        />
        <div
          aria-hidden
          className="bg-gray-500 animate-pulse rounded-full flex-1 h-10"
        />
        <div
          aria-hidden
          className="bg-gray-500 animate-pulse rounded-full flex-1 h-10"
        />
        <div
          aria-hidden
          className="bg-gray-500 animate-pulse rounded-full flex-1 h-10"
        />
      </div>
    );
  }

  const categories = data ?? [];

  return (
    <div className="flex gap-2 overflow-x-scroll w-full scrollbar-none">
      {categories.map((category: Category) => (
        <Button
          key={category.id}
          onClick={() => onChange(category.slug)}
          className="rounded-full border-2 border-white capitalize p-0 bg-transparent text-black dark:text-white has-checked:text-white hover:text-white has-checked:bg-primary has-checked:border-primary hover:border-primary"
        >
          <Label
            htmlFor={category.slug}
            className="text-sm py-2 px-4 size-full hover:cursor-pointer font-normal"
          >
            {category.name}
            <Input
              id={category.slug}
              className="hidden"
              name="category"
              type="radio"
              value={category.slug}
            />
          </Label>
        </Button>
      ))}
    </div>
  );
}
