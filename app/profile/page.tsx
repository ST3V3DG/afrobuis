import { Sidebar } from "@/components/sidebar"
import { UserProfile } from "@/components/user-profile"
import { Post } from "@/components/post"
import { MobileNav } from "@/components/mobile-nav"
import { ThemeToggle } from "@/components/theme-toggle"
import Image from "next/image"

const userPosts = [
  {
    id: 1,
    user: {
      name: "John Doe",
      username: "@johndoe",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    content: "Working on some exciting new features for our platform. Can't wait to share them with everyone! 🚀",
    created_at: "2025-09-24",
    numberLikes: 156,
    numberReposts: 43,
    numberComments: 28,
    comments: [],
    isLiked: false,
    isReposted: false,
  },
  {
    id: 2,
    user: {
      name: "John Doe",
      username: "@johndoe",
      avatar: "/placeholder.svg?height=40&width=40",
    },
    content:
      "Just finished reading an amazing article about the future of web development. The possibilities are endless!",
    created_at: "2025-09-24",
    numberLikes: 156,
    numberReposts: 43,
    numberComments: 28,
    comments: [],
    isLiked: false,
    isReposted: false,
  },
]

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="flex max-w-7xl mx-auto">
        {/* Sidebar - Hidden on mobile */}
        <div className="hidden lg:block w-64 shrink-0 h-screen sticky top-0">
          <Sidebar />
        </div>

        {/* Main Content */}
        <div className="flex-1 border-x">
          {/* Header */}
          <div className="sticky top-0 bg-background/80 backdrop-blur-md border-b p-4">
           <div className="flex items-center justify-between lg:justify-start space-x-3">
                {/* <Bell className="size-6 text-primary hidden lg:block" /> */}
                <h1 className="text-xl font-bold text-foreground hidden lg:block">
                  Profile
                </h1>
                <div className="lg:hidden w-36">
                  <Image src="/images/full-logo.png" priority={true} alt={`${process.env.NEXT_PUBLIC_APP_NAME} logo`} width={500} height={100}/>
                  </div>
                <ThemeToggle className="lg:hidden" />
              </div>
          </div>

          {/* Profile */}
          <div className="p-4">
            <UserProfile />
          </div>

          {/* Posts */}
          <div className="divide-y divide-border">
            {userPosts.map((post) => (
              <Post key={post.id} post={post} />
            ))}
          </div>
        </div>

        {/* Right Panel - Hidden on mobile and tablet */}
        <div className="hidden xl:block w-80 p-4 h-screen sticky top-0 overflow-y-scroll">
          <div className="space-y-4">
            {/* Additional profile info or suggestions could go here */}
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="lg:hidden">
        <MobileNav activeLink="profile" />
      </div>
    </div>
  );
}
