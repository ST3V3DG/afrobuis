import Image from "next/image";
import type { ReactNode } from "react";
import { ThemeToggle } from "@/components/theme-toggle";

export function Header({
	children,
	title,
}: {
	children?: ReactNode;
	title: string;
}) {
	return (
		<div className="sticky w-full flex flex-nowrap justify-between items-center z-10 top-0 bg-background/80 backdrop-blur-md border-b p-4 gap-4">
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
	);
}
