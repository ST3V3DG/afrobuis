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
    <div className="fixed h-full w-64 xl:w-80 p-4 flex flex-col">
      {/* Logo */}
      <div className="mb-8">
        <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
          <span className="text-black font-bold text-xl">X</span>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => (
          <Link key={item.label} href={item.href}>
            <Button 
              variant="ghost" 
              className="w-full justify-start text-xl py-6 px-4 hover:bg-gray-900 rounded-full"
            >
              <item.icon className="w-6 h-6 mr-4" />
              <span className="hidden xl:block">{item.label}</span>
            </Button>
          </Link>
        ))}
      </nav>

      {/* Post Button */}
      <Button className="w-full bg-blue-500 hover:bg-blue-600 rounded-full py-3 text-lg font-bold mb-4">
        <span className="hidden xl:block">Post</span>
        <span className="xl:hidden">+</span>
      </Button>

      {/* User Profile */}
      <div className="flex items-center space-x-3 p-3 rounded-full hover:bg-gray-900 cursor-pointer">
        <Avatar>
          <AvatarImage src="/placeholder.svg?height=40&width=40" />
          <AvatarFallback>JD</AvatarFallback>
        </Avatar>
        <div className="hidden xl:block flex-1">
          <p className="font-semibold">John Doe</p>
          <p className="text-gray-500 text-sm">@johndoe</p>
        </div>
        <MoreHorizontal className="hidden xl:block w-5 h-5" />
      </div>
    </div>
  )
}
