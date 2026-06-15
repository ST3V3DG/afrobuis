import Image from "next/image";
import type { ReactNode } from "react";
import { CategoriesFilter } from "@/components/categories-filter";
import { ThemeToggle } from "@/components/theme-toggle";

export function Header({
	children,
  title,
	showCategories = false,
}: {
	children?: ReactNode;
	title: string;
	showCategories?: boolean;
}) {
  return (
    <div className="flex flex-col gap-6 border-b w-full p-4">
      <div className="flex flex-nowrap justify-between items-center gap-4">
			<h1 className="text-xl font-bold text-foreground hidden lg:block">
				{title}
			</h1>
			<div className="lg:hidden w-36">
				<Image
					src={"/images/full-logo.png"}
					priority={true}
					alt={`${process.env.NEXT_PUBLIC_APP_NAME} logo`}
					width={500}
					height={100}
				/>
			</div>
			{children}
			<ThemeToggle className="lg:hidden" />
      </div>
      {showCategories && <CategoriesFilter onChange={() => {}} />}
    </div>
	);
}
