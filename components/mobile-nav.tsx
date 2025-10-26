import Link from "next/link"
import { Home, Search, Bell, Mail, User } from "lucide-react"
import { Button } from "@/components/ui/button"

type MobileNavProps = {
  activeLink?: string;
};

export function MobileNav({ activeLink = "home" }: MobileNavProps) {
  const navItems = [
    { icon: Home, label: "Home", href: "/", key: "home" },
    { icon: Search, label: "Explore", href: "/explore", key: "explore" },
    { icon: Bell, label: "Notifications", href: "/notifications", key: "notifications" },
    { icon: Mail, label: "Messages", href: "/messages", key: "messages" },
    { icon: User, label: "Profile", href: "/profile", key: "profile" },
  ]

  return (
    <>
      <div className="h-18"></div>
      <div className="fixed bottom-0 left-0 right-0 bg-background border-t">
        <div className="flex justify-around py-2">
          {navItems.map((item) => (
            <Link key={item.key} href={item.href}>
              <Button
                variant="ghost"
                size="sm"
                className={`flex flex-col items-center space-y-1 cursor-pointer rounded-xs h-auto py-2 px-3 ${activeLink === item.key ? "text-primary" : "text-muted-foreground"
                  }`}
              >
                <item.icon className="size-5" />
                <span className="text-xs">{item.label}</span>
              </Button>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
