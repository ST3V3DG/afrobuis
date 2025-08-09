import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Home, Search, Bell, Mail, Bookmark, User, MoreHorizontal, Settings } from 'lucide-react'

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
    <div className="sticky top-0 h-full p-4 flex flex-col">
      {/* Logo */}
      <div className="mb-8">
        <div className="text-blue-600 flex items-center justify-center">
          <span className="font-bold text-xl">AfroBuiss</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => (
          <Link key={item.label} href={item.href}>
            <Button
              variant="ghost"
              className="w-full justify-start text-xl py-6 px-4 cursor-pointer hover:bg-blue-600 hover:text-white rounded"
            >
              <item.icon className="size-6 mr-4" />
              <span>{item.label}</span>
            </Button>
          </Link>
        ))}
      </nav>

      {/* Post Button */}
      <Button className="bg-blue-600 hover:bg-blue-600/80 rounded py-3 text-lg font-bold mb-4 cursor-pointer">
        <span>Post</span>
        <span>+</span>
      </Button>

      {/* User Profile */}
      <div className="flex items-center space-x-3 p-3 rounded hover:bg-blue-600 cursor-pointer group">
        <Avatar>
          <AvatarImage src="/placeholder.svg?height=40&width=40" />
          <AvatarFallback>JD</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <p className="font-semibold">John Doe</p>
          <p className="text-gray-500 text-sm group-hover:text-gray-400">
            @johndoe
          </p>
        </div>
        <MoreHorizontal className="size-5" />
      </div>
    </div>
  );
}
