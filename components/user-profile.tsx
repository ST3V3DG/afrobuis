import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardHeader } from "@/components/ui/card"
import { MapPin, Calendar, LinkIcon } from "lucide-react"

const userProfile = {
  name: "John Doe",
  username: "@johndoe",
  bio: "Software developer passionate about building amazing user experiences. Love to share insights about tech and innovation.",
  location: "Lagos, Nigeria",
  website: "johndoe.dev",
  joinDate: "March 2020",
  following: 234,
  followers: 1205,
  posts: 342,
}

export function UserProfile() {
  return (
    <div className="space-y-4">
      {/* Cover Photo */}
      <div className="h-48 bg-gradient-to-r from-primary/20 to-primary/40 rounded-xs"></div>

      {/* Profile Info */}
      <Card className="relative -mt-16 rounded-xs">
        <CardHeader className="pb-2">
          <div className="flex justify-between items-start">
            <Avatar className="h-24 w-24 border-4 border-background">
              <AvatarImage src="/placeholder.svg?height=96&width=96" alt="JD" />
              <AvatarFallback className="bg-muted text-muted-foreground text-2xl">JD</AvatarFallback>
            </Avatar>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-xs">Edit Profile</Button>
          </div>

          <div className="space-y-2">
            <div>
              <h1 className="text-2xl font-bold text-foreground">{userProfile.name}</h1>
              <p className="text-muted-foreground">{userProfile.username}</p>
            </div>

            <p className="text-foreground">{userProfile.bio}</p>

            <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
              <div className="flex items-center space-x-1">
                <MapPin className="h-4 w-4" />
                <span>{userProfile.location}</span>
              </div>
              <div className="flex items-center space-x-1">
                <LinkIcon className="h-4 w-4" />
                <span className="text-primary hover:underline cursor-pointer">{userProfile.website}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Calendar className="h-4 w-4" />
                <span>Joined {userProfile.joinDate}</span>
              </div>
            </div>

            <div className="flex space-x-6 text-sm">
              <div>
                <span className="font-bold text-foreground">{userProfile.following}</span>
                <span className="text-muted-foreground ml-1">Following</span>
              </div>
              <div>
                <span className="font-bold text-foreground">{userProfile.followers}</span>
                <span className="text-muted-foreground ml-1">Followers</span>
              </div>
              <div>
                <span className="font-bold text-foreground">{userProfile.posts}</span>
                <span className="text-muted-foreground ml-1">Posts</span>
              </div>
            </div>
          </div>
        </CardHeader>
      </Card>
    </div>
  )
}
