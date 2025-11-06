import { Sidebar } from "@/components/sidebar";
import { MobileNav } from "@/components/mobile-nav";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ThemeToggle } from "@/components/theme-toggle";
import Image from "next/image";
import BookmarksList from "@/components/bookmarks-list";
import { Suspense } from "react";
import Loader from "@/components/loader";

export default function BookmarksPage() {
  const bookmarkedPosts = [
    {
      id: 1,
      user: {
        name: "Sarah Johnson",
        username: "@sarahj",
        profile_photo_url: "/placeholder.svg?height=40&width=40",
      },
      content:
        "Just launched my new startup focused on sustainable tech solutions! Excited to share this journey with everyone. #TechForGood #Sustainability",
      created_at: "2025-09-24",
      numberLikes: 24,
      numberReposts: 8,
      numberComments: 12,
      comments: [],
      bookmarked: true,
      isLiked: false,
      isReposted: false,
    },
    {
      id: 2,
      user: {
        name: "Michael Chen",
        username: "@mchen",
        profile_photo_url: "/placeholder.svg?height=40&width=40",
      },
      content:
        "Amazing conference today on AI and machine learning. The future is looking bright for African tech innovation! 🚀",
      created_at: "2025-09-24",
      numberLikes: 156,
      numberReposts: 43,
      numberComments: 28,
      comments: [],
      bookmarked: true,
      isLiked: false,
      isReposted: false,
    },
    {
      id: 3,
      user: {
        name: "Amara Okafor",
        username: "@amarao",
        profile_photo_url: "/placeholder.svg?height=40&width=40",
      },
      content:
        "Sharing some insights from my latest research on fintech adoption in emerging markets. The data is fascinating!",
      created_at: "2025-09-24",
      numberLikes: 89,
      numberReposts: 22,
      numberComments: 15,
      comments: [],
      bookmarked: true,
      isLiked: false,
      isReposted: false,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="flex">
        {/* Sidebar - Hidden on mobile */}
        <div className="hidden lg:block w-64 shrink-0 h-screen sticky top-0">
          <Sidebar />
        </div>

        {/* Main Content */}
        <div className="flex-1 border-x">
          {/* Header */}
          <div className="sticky top-0 bg-background/80 backdrop-blur-md border-b p-4">
            <div className="flex justify-between items-center space-x-3 mb-4">
              {/* <Bookmark className="size-6 text-primary" /> */}
              <h1 className="text-xl font-bold text-foreground hidden lg:block">
                Bookmarks
              </h1>
              <div className="lg:hidden w-36">
                <Image
                  src={"/images/full-logo.png"}
                  priority={true}
                  alt={`${process.env.NEXT_PUBLIC_APP_NAME} logo`}
                  width={144}
                  height={29}
                />
              </div>
              <ThemeToggle className="lg:hidden" />
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground size-4" />
              <Input
                placeholder="Search bookmarks"
                className="pl-10 bg-muted border-0 rounded-xs focus-visible:ring-2 focus-visible:ring-primary"
              />
            </div>
          </div>

          {/* Bookmarked Posts */}
          <Suspense fallback={<Loader />}>
            <BookmarksList bookmarkedPosts={bookmarkedPosts} />
          </Suspense>
        </div>

        {/* Right Panel - Hidden on mobile and tablet */}
        <div className="hidden xl:block w-80 p-4">
          <Card className="rounded-xs">
            <CardHeader>
              <CardTitle>Bookmark Collections</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="p-2 hover:bg-muted cursor-pointer rounded-xs">
                <p className="font-medium text-foreground">All Bookmarks</p>
                <p className="text-sm text-muted-foreground">
                  {bookmarkedPosts.length} posts
                </p>
              </div>
              <div className="p-2 hover:bg-muted cursor-pointer rounded-xs">
                <p className="font-medium text-foreground">Tech & Innovation</p>
                <p className="text-sm text-muted-foreground">2 posts</p>
              </div>
              <div className="p-2 hover:bg-muted cursor-pointer rounded-xs">
                <p className="font-medium text-foreground">Business</p>
                <p className="text-sm text-muted-foreground">1 post</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="lg:hidden">
        <MobileNav />
      </div>
    </div>
  );
}
