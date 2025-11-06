import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { TrendingUp, Users } from "lucide-react"

const trendingTopics = [
  { tag: "#AfroBuiss", posts: "12.5K posts" },
  { tag: "#TechAfrica", posts: "8.2K posts" },
  { tag: "#Innovation", posts: "15.7K posts" },
  { tag: "#Startup", posts: "9.1K posts" },
]

const suggestedUsers = [
  { name: "Sarah Johnson", username: "@sarahj", followers: "2.1K" },
  { name: "Michael Chen", username: "@mchen", followers: "1.8K" },
  { name: "Amara Okafor", username: "@amarao", followers: "3.2K" },
]

export function RightPanel() {
  return (
    <div className="w-80 p-4 space-y-4">
      {/* Trending Topics */}
      <Card className="rounded-xs">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <TrendingUp className="size-5 text-primary" />
            <span>What's happening</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {trendingTopics.map((topic, index) => (
            <div
              key={index}
              className="hover:bg-muted p-2 rounded-xs cursor-pointer"
            >
              <p className="font-semibold text-foreground">{topic.tag}</p>
              <p className="text-sm text-muted-foreground">{topic.posts}</p>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Who to Follow */}
      <Card className="rounded-xs">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Users className="size-5 text-primary" />
            <span>Who to follow</span>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {suggestedUsers.map((user, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <Avatar className="h-10 w-10">
                  <AvatarImage src="/placeholder.svg?height=40&width=40" alt={user.name} />
                  <AvatarFallback className="bg-muted text-muted-foreground">
                    {user.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-foreground">{user.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {user.username} • {user.followers} followers
                  </p>
                </div>
              </div>
              <Button
                size="sm"
                className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-xs cursor-pointer"
              >
                Follow
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
