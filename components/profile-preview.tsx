import { MoreHorizontal } from "lucide-react";
import Link from "next/link";
import { LogoutButton } from "@/components/logout-button";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { User } from "@/lib/types";

export function ProfilePreview({ user }: { user: User }) {
  return (
    <div className="flex items-center space-x-2">
      <ThemeToggle className="group-hover:text-white" />
      <DropdownMenu>
        <DropdownMenuTrigger className="cursor-pointer">
          <MoreHorizontal className="size-5 group-hover:text-primary-foreground" />
        </DropdownMenuTrigger>
        <DropdownMenuContent className="rounded-xs *:rounded-xs *:cursor-pointer space-y-1 flex flex-col">
          <DropdownMenuLabel asChild>
            <Link href={`/users/${user.id}`} className="w-full mb-0">
              My Profile
            </Link>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          {/*<DropdownMenuItem>Settings</DropdownMenuItem>*/}
          <DropdownMenuItem asChild>
            <LogoutButton />
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
