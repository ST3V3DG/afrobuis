import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Home, Search, Bell, Mail, Bookmark, User, MoreHorizontal, LogOut } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import LogoutButton from "./logout-button"

export function Sidebar() {
  const menuItems = [
    { icon: Home, label: "Home", href: "/" },
    { icon: Search, label: "Explore", href: "/explore" },
    { icon: Bell, label: "Notifications", href: "/notifications" },
    { icon: Mail, label: "Messages", href: "/messages" },
    { icon: Bookmark, label: "Bookmarks", href: "/bookmarks" },
    { icon: User, label: "Profile", href: "/profile" },
    { icon: MoreHorizontal, label: "More", href: "/more" },
  ]

  return (
    <div className="sticky top-0 h-full p-4 flex flex-col bg-background">
      {/* Logo */}
      <div className="mb-8">
        <div className="flex items-center space-x-2">
          <div className="size-8 rounded-full bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-lg">A</span>
          </div>
          <span className="font-bold text-xl text-primary">
            {process.env.NEXT_PUBLIC_APP_NAME}
          </span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => (
          <Link key={item.label} href={item.href}>
            <Button
              variant="ghost"
              className="w-full justify-start text-xl py-6 px-4 cursor-pointer hover:bg-primary hover:text-primary-foreground rounded-xs text-foreground"
            >
              <item.icon className="size-6 mr-4" />
              <span>{item.label}</span>
            </Button>
          </Link>
        ))}
      </nav>

      {/* Post Button */}
      <Button className="bg-primary hover:bg-primary/90 rounded-xs py-3 text-lg font-bold mb-4 cursor-pointer text-primary-foreground">
        <span>Post</span>
      </Button>

      {/* User Profile */}
      <div className="flex items-center space-x-3 p-3 rounded-xs hover:bg-primary cursor-pointer group">
        <Avatar>
          <AvatarImage src="/placeholder.svg?height=40&width=40" />
          <AvatarFallback className="bg-muted text-muted-foreground">
            JD
          </AvatarFallback>
        </Avatar>
        <Link href="/profile" className="flex-1">
          <p className="font-semibold text-foreground group-hover:text-primary-foreground">
            John Doe
          </p>
          <p className="text-muted-foreground text-sm group-hover:text-primary-foreground/80">
            @johndoe
          </p>
        </Link>
        <div className="flex items-center space-x-2">
          <ThemeToggle />
          <DropdownMenu>
            <DropdownMenuTrigger className="cursor-pointer">
              <MoreHorizontal className="size-5 text-muted-foreground group-hover:text-primary-foreground" />
            </DropdownMenuTrigger>
            <DropdownMenuContent className="rounded-xs *:rounded-xs *:cursor-pointer space-y-1 flex flex-col">
              <DropdownMenuLabel asChild>
                <Link href="/profile" className="w-full mb-0">
                  My Profile
                </Link>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Settings</DropdownMenuItem>
              <DropdownMenuItem asChild>
                <LogoutButton />
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </div>
  );
}
