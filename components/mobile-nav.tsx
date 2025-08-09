import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Home, Search, Bell, Mail, User } from 'lucide-react'

export function MobileNav({
  activeLink,
}: {
  activeLink?: "home" | "explore" | "notifications" | "messages" | "profile";
}) {
  const menuItems = [
    { icon: Home, label: "home", href: "/" },
    { icon: Search, label: "explore", href: "/explore" },
    { icon: Bell, label: "notifications", href: "/notifications" },
    { icon: Mail, label: "messages", href: "/messages" },
    { icon: User, label: "profile", href: "/profile" },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-black border-t border-gray-800 p-2">
      <div className="flex justify-around">
        {menuItems.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className={
              activeLink ===
              (item.label as
                | "home"
                | "explore"
                | "notifications"
                | "messages"
                | "profile"
                | undefined)
                ? "relative text-blue-600 before:absolute before:-bottom-2 before:bg-blue-600 before:h-1 before:w-full before:rounded before:z-999"
                : ""
            }
          >
            <Button
              variant="ghost"
              size="sm"
              className="flex flex-col items-center p-2"
            >
              <item.icon className="size-6" />
            </Button>
          </Link>
        ))}
      </div>
    </div>
  );
}
