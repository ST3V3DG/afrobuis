import { Button } from "./ui/button"
import { Share } from "lucide-react"

export default function ShareButton() {
  return (
    <Button
      variant="ghost"
      size="sm"
      className="text-muted-foreground hover:text-sky-600 hover:bg-sky-600/10 cursor-pointer"
    >
      <Share className="size-5" />
    </Button>
  )
}
