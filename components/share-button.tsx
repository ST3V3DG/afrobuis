import { cn } from "@/lib/utils"
import { Button } from "./ui/button"
import { Share } from "lucide-react"

export default function ShareButton({ className }: { className?: string }) {
  return (
    <Button
      variant="ghost"
      size="sm"
      className={cn('text-muted-foreground hover:text-sky-600 hover:bg-sky-600/10 cursor-pointer p-4 rounded-xs', className)}
    >
      <Share className="size-4 mr-0.5" />
    </Button>
  )
}
