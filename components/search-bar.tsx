"use client";

import { Search, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { debounce } from "@/lib/utils";

type SearchBarProps = {
	onSearch: (value: string) => void;
	placeholder?: string;
	className?: string;
	delay?: number;
};

export function SearchBar({
	onSearch,
	placeholder = "Search...",
	className,
	delay = 300,
}: SearchBarProps) {
	const [value, setValue] = useState("");

	const debouncedEmit = debounce(onSearch, delay);

	useEffect(() => {
		debouncedEmit(value);
	}, [value, debouncedEmit]);

	return (
		<div className={`relative ml-auto max-w-96 ${className ?? ""}`}>
			<Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground size-4" />
			<Input
				placeholder={placeholder}
				value={value}
				onChange={(event) => setValue(event.target.value)}
				className="peer pl-10 pr-10 w-full bg-muted border-0 focus-visible:ring-2 focus-visible:ring-primary rounded-xs"
			/>
			<Button
				type="button"
				aria-label="Clear search"
				onClick={() => setValue("")}
				variant="ghost"
				size="sm"
				className="absolute right-0 top-1/2 -translate-y-1/2 p-1 rounded-sm text-muted-foreground hover:text-foreground opacity-0 pointer-events-none peer-focus:opacity-100 peer-focus:pointer-events-auto peer-[:not(:placeholder-shown)]:opacity-100 peer-[:not(:placeholder-shown)]:pointer-events-auto transition-opacity"
			>
				<X className="size-4" />
			</Button>
		</div>
	);
}
