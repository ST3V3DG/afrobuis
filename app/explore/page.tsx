"use client"

import { Sidebar } from "@/components/sidebar"
import { MobileNav } from "@/components/mobile-nav"
import { Search, TrendingUp, Users, Hash } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const trendingTopics = [
  { tag: "#AfroBuiss", posts: "12.5K posts" },
  { tag: "#TechAfrica", posts: "8.2K posts" },
  { tag: "#Innovation", posts: "15.7K posts" },
  { tag: "#Startup", posts: "9.1K posts" },
  { tag: "#Community", posts: "6.8K posts" },
]

const suggestedUsers = [
  { name: "Sarah Johnson", username: "@sarahj", followers: "2.1K", avatar: "/placeholder.svg?height=40&width=40" },
  { name: "Michael Chen", username: "@mchen", followers: "1.8K", avatar: "/placeholder.svg?height=40&width=40" },
  { name: "Amara Okafor", username: "@amarao", followers: "3.2K", avatar: "/placeholder.svg?height=40&width=40" },
  { name: "David Kim", username: "@dkim", followers: "1.5K", avatar: "/placeholder.svg?height=40&width=40" },
]

export default function ExplorePage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="flex">
        {/* Sidebar - Hidden on mobile */}
        <div className="hidden lg:block w-64 shrink-0">
          <Sidebar />
        </div>

        {/* Main Content */}
        <div className="flex-1 border-x border-border">
          {/* Header */}
          <div className="sticky top-0 bg-background/80 backdrop-blur-md border-b border-border p-4">
            <h1 className="text-xl font-bold text-foreground mb-4">Explore</h1>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search AfroBuiss"
                className="pl-10 bg-muted border-0 focus-visible:ring-2 focus-visible:ring-primary"
              />
            </div>
          </div>

          {/* Content */}
          <div className="p-4 space-y-6">
            {/* Trending Topics */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="h-5 w-5 text-primary" />
                  <span>Trending Topics</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {trendingTopics.map((topic, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 rounded-lg hover:bg-muted cursor-pointer transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <Hash className="h-4 w-4 text-primary" />
                      <div>
                        <p className="font-semibold text-foreground">{topic.tag}</p>
                        <p className="text-sm text-muted-foreground">{topic.posts}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Suggested Users */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Users className="h-5 w-5 text-primary" />
                  <span>Who to Follow</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {suggestedUsers.map((user, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Avatar>
                        <AvatarImage src={user.avatar || "/placeholder.svg"} />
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
                    <Button size="sm" className="bg-primary hover:bg-primary/90 text-primary-foreground">
                      Follow
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Right Panel - Hidden on mobile and tablet */}
        <div className="hidden xl:block w-80 p-4">
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Popular Categories</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  Technology
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  Business
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  Culture
                </Button>
                <Button variant="outline" className="w-full justify-start bg-transparent">
                  Sports
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="lg:hidden">
        <MobileNav activeLink="explore" />
      </div>
    </div>
  )
}
