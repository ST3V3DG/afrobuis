import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Heart, UserPlus, MessageCircle, Repeat2 } from 'lucide-react'

const notifications = [
  {
    id: "1",
    type: "like",
    user: {
      name: "Sarah Chen",
      username: "sarahchen",
      avatar: "/placeholder.svg?height=40&width=40"
    },
    content: "liked your post",
    timestamp: "2h",
    postPreview: "Just shipped a new feature! The feeling..."
  },
  {
    id: "2",
    type: "follow",
    user: {
      name: "Alex Rodriguez",
      username: "alexdev",
      avatar: "/placeholder.svg?height=40&width=40"
    },
    content: "started following you",
    timestamp: "4h"
  },
  {
    id: "3",
    type: "comment",
    user: {
      name: "Maya Patel",
      username: "mayaui",
      avatar: "/placeholder.svg?height=40&width=40"
    },
    content: "replied to your post",
    timestamp: "6h",
    postPreview: "Great insights on UI design!"
  },
  {
    id: "4",
    type: "repost",
    user: {
      name: "Emma Wilson",
      username: "emmawilson",
      avatar: "/placeholder.svg?height=40&width=40"
    },
    content: "reposted your post",
    timestamp: "1d",
    postPreview: "The intersection of aesthetics and functionality..."
  }
]

const getNotificationIcon = (type: string) => {
  switch (type) {
    case "like":
      return <Heart className="w-6 h-6 text-red-500 fill-current" />
    case "follow":
      return <UserPlus className="w-6 h-6 text-blue-500" />
    case "comment":
      return <MessageCircle className="w-6 h-6 text-blue-500" />
    case "repost":
      return <Repeat2 className="w-6 h-6 text-green-500" />
    default:
      return null
  }
}

export function NotificationsList() {
  return (
    <div className="min-h-screen">
      <div className="sticky top-0 bg-black/80 backdrop-blur-md border-b border-gray-800 p-4">
        <h1 className="text-xl font-bold">Notifications</h1>
      </div>

      <div>
        {notifications.map((notification) => (
          <div key={notification.id} className="border-b border-gray-800 p-4 hover:bg-gray-950/50 transition-colors">
            <div className="flex space-x-3">
              <div className="flex-shrink-0">
                {getNotificationIcon(notification.type)}
              </div>
              
              <div className="flex-1">
                <div className="flex items-center space-x-2">
                  <Avatar className="w-8 h-8">
                    <AvatarImage src={notification.user.avatar || "/placeholder.svg"} />
                    <AvatarFallback>{notification.user.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="text-sm">
                      <span className="font-semibold">{notification.user.name}</span>
                      <span className="text-gray-500 ml-1">@{notification.user.username}</span>
                      <span className="ml-2">{notification.content}</span>
                      <span className="text-gray-500 ml-2">· {notification.timestamp}</span>
                    </p>
                    {notification.postPreview && (
                      <p className="text-gray-500 text-sm mt-1 truncate">
                        "{notification.postPreview}"
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
