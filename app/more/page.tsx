// server component: can render server-only Sidebar

import { Sidebar } from "@/components/sidebar"
import { MobileNav } from "@/components/mobile-nav"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Settings,
  HelpCircle,
  Shield,
  Bell,
  User,
  Palette,
  Download,
  Share,
  BarChart3,
  Users,
} from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import Image from "next/image"

const menuItems = [
  {
    category: "Account",
    items: [
      { icon: User, label: "Profile Settings", description: "Manage your profile information" },
      { icon: Bell, label: "Notifications", description: "Control your notification preferences" },
      { icon: Shield, label: "Privacy & Safety", description: "Manage your privacy settings" },
    ],
  },
  {
    category: "Appearance",
    items: [{ icon: Palette, label: "Theme", description: "Choose your preferred theme", component: <ThemeToggle /> }],
  },
  {
    category: "Content",
    items: [
      { icon: BarChart3, label: "Analytics", description: "View your post performance" },
      { icon: Users, label: "Audience", description: "See who follows you" },
      { icon: Download, label: "Download Data", description: "Export your account data" },
    ],
  },
  {
    category: "Support",
    items: [
      { icon: HelpCircle, label: "Help Center", description: "Get help and support" },
      { icon: Share, label: `Share ${ process.env.NEXT_PUBLIC_APP_NAME}`, description: "Invite friends to join" },
    ],
  },
]

export default function MorePage() {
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
            <div className="flex justify-between items-center space-x-3">
              <h1 className="text-xl font-bold text-foreground hidden lg:block">More</h1>
              <div className="lg:hidden w-full flex justify-between items-center">
                <Image
                  src={"/images/full-logo.png"}
                  priority={true}
                  alt={`${process.env.NEXT_PUBLIC_APP_NAME} logo`}
                  width={144}
                  height={29}
                />
                <ThemeToggle className="lg:hidden"/>
            </div>
          </div>

          {/* Content */}
          <div className="p-4 space-y-6">
            {menuItems.map((section, sectionIndex) => (
              <Card key={(sectionIndex)} className="rounded-xs">
                <CardHeader>
                  <CardTitle className="text-lg text-foreground">
                    {section.category}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  {section.items.map((item, itemIndex) => (
                    <div
                      key={(itemIndex)}
                      className="flex items-center justify-between p-3 hover:bg-muted cursor-pointer rounded-xs"
                    >
                      <div className="flex items-center space-x-3">
                        <item.icon className="size-5 text-primary" />
                        <div>
                          <p className="font-medium text-foreground">
                            {item.label}
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {item.description}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        {/* {item.component && item.component}
                        {!item.component && <ChevronRight className="size-4 text-muted-foreground" />} */}
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>

            {/* App Info */}
            
            <div className="p-4 space-y-6">
            <Card className="rounded-xs">
              <CardHeader>
                <CardTitle className="text-lg text-foreground">About</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="size-16 rounded-full bg-primary flex items-center justify-center mx-auto mb-4">
                    <span className="text-primary-foreground font-bold text-2xl">
                      A
                    </span>
                  </div>
                  <h2 className="text-xl font-bold text-foreground">
                    {process.env.NEXT_PUBLIC_APP_NAME}
                  </h2>
                  <p className="text-muted-foreground">Version 1.0.0</p>
                </div>

                <div className="space-y-2 text-center">
                  <Button variant="outline" className="w-full bg-transparent rounded-xs cursor-pointer">
                    Terms of Service
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent rounded-xs cursor-pointer">
                    Privacy Policy
                  </Button>
                  <Button variant="outline" className="w-full bg-transparent rounded-xs cursor-pointer">
                    Community Guidelines
                  </Button>
                </div>
              </CardContent>
            </Card>
            </div>
          </div>
        </div>

        {/* Right Panel - Hidden on mobile and tablet */}
        <div className="hidden xl:block w-80 p-4 sticky top-0 h-screen">
          <Card className="rounded-xs">
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <Button
                variant="outline"
                className="w-full justify-start bg-transparent rounded-xs"
              >
                <Settings className="mr-2 size-4" />
                Settings
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start bg-transparent rounded-xs"
              >
                <HelpCircle className="mr-2 size-4" />
                Help & Support
              </Button>
              <Button
                variant="outline"
                className="w-full justify-start bg-transparent rounded-xs"
              >
                <Share className="mr-2 size-4" />
                Share App
              </Button>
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
