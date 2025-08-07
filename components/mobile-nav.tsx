import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Home, Search, Bell, Mail } from 'lucide-react'

export function MobileNav() {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-black border-t border-gray-800 p-2">
      <div className="flex justify-around">
        <Link href="/">
          <Button variant="ghost" size="sm" className="flex flex-col items-center p-2">
            <Home className="w-6 h-6" />
          </Button>
        </Link>
        <Link href="/explore">
          <Button variant="ghost" size="sm" className="flex flex-col items-center p-2">
            <Search className="w-6 h-6" />
          </Button>
        </Link>
        <Link href="/notifications">
          <Button variant="ghost" size="sm" className="flex flex-col items-center p-2">
            <Bell className="w-6 h-6" />
          </Button>
        </Link>
        <Link href="/messages">
          <Button variant="ghost" size="sm" className="flex flex-col items-center p-2">
            <Mail className="w-6 h-6" />
          </Button>
        </Link>
      </div>
    </div>
  )
}
