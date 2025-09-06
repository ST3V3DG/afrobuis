import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Heart, MessageCircle, Repeat2, UserPlus } from "lucide-react"

const notifications = [
  {
    id: 1,
    type: "like",
    user: { name: "Sarah Johnson", username: "@sarahj", avatar: "/placeholder.svg?height=40&width=40" },
    content: "liked your post",
    time: "2m",
    read: false,
  },
  {
    id: 2,
    type: "comment",
    user: { name: "Michael Chen", username: "@mchen", avatar: "/placeholder.svg?height=40&width=40" },
    content: "commented on your post",
    time: "1h",
    read: false,
  },
  {
    id: 3,
    type: "repost",
    user: { name: "Amara Okafor", username: "@amarao", avatar: "/placeholder.svg?height=40&width=40" },
    content: "reposted your post",
    time: "3h",
    read: true,
  },
  {
    id: 4,
    type: "follow",
    user: { name: "David Kim", username: "@dkim", avatar: "/placeholder.svg?height=40&width=40" },
    content: "started following you",
    time: "1d",
    read: true,
  },
]

const getNotificationIcon = (type: string) => {
  switch (type) {
    case "like":
      return <Heart className="size-4 text-red-500" />
    case "comment":
      return <MessageCircle className="size-4 text-primary" />
    case "repost":
      return <Repeat2 className="size-4 text-green-500" />
    case "follow":
      return <UserPlus className="size-4 text-primary" />
    default:
      return null
  }
}

export function NotificationsList() {
  return (
    <div className="divide-y divide-border">
      {notifications.map((notification) => (
        <div
          key={notification.id}
          className={`p-4 hover:bg-muted/50 transition-colors cursor-pointer ${
            !notification.read ? "bg-primary/5" : ""
          }`}
        >
          <div className="flex space-x-3 items-center">
            <div className="flex-shrink-0 mt-1">{getNotificationIcon(notification.type)}</div>
            <Avatar className="size-10">
              <AvatarImage src={notification.user.avatar || "/placeholder.svg"} />
              <AvatarFallback className="bg-muted text-muted-foreground">
                {notification.user.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <div className="flex items-center space-x-2">
                <span className="font-semibold text-foreground">{notification.user.name}</span>
                <span className="text-muted-foreground">{notification.content}</span>
                <span className="text-muted-foreground">·</span>
                <span className="text-muted-foreground text-sm">{notification.time}</span>
              </div>
              {notification.type === "follow" && (
                <div className="mt-2">
                  <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-xs">
                    Follow back
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
