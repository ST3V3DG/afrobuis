import { Bell } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { CategoriesFilter } from "@/components/categories-filter";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Header({
  children,
  title,
  showCategories = false,
  onCategoryChange,
  className,
}: {
  children?: ReactNode;
  title: string;
  showCategories?: boolean;
  onCategoryChange?: (categoryId?: number) => void;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col gap-6 border-b w-full p-4 bg-background", className)}>
      <div className="flex flex-nowrap justify-between items-center gap-4">
        <h1 className="text-xl font-bold text-foreground hidden lg:block">
          {title}
        </h1>
        <Link href="/" className="lg:hidden w-44">
          <Image
            src={"/images/full-logo.png"}
            priority={true}
            alt={`${process.env.NEXT_PUBLIC_APP_NAME} logo`}
            width={500}
            height={100}
          />
        </Link>
        {children}
        <div className="flex gap-2">
          <Link href="/notifications">
            <Button
              variant="ghost"
              size="sm"
              className=" cursor-pointer rounded-full size-10"
            >
              <Bell className="size-5" />
            </Button>
          </Link>
          <ThemeToggle />
        </div>
      </div>
      {showCategories && (
        <CategoriesFilter onChange={onCategoryChange ?? (() => {})} />
      )}
    </div>
  );
}
