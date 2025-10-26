"use client";

import { MobileNav } from "@/components/mobile-nav";
import { Search, Send, MoreHorizontal } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useState } from "react";
import { ThemeToggle } from "@/components/theme-toggle";
import Image from "next/image";

const conversations = [
  {
    id: 1,
    name: "Sarah Johnson",
    username: "@sarahj",
    avatar: "/placeholder.svg?height=40&width=40",
    lastMessage: "Hey! How's the new project going?",
    time: "2m",
    unread: true,
  },
  {
    id: 2,
    name: "Michael Chen",
    username: "@mchen",
    avatar: "/placeholder.svg?height=40&width=40",
    lastMessage: "Thanks for sharing that article!",
    time: "1h",
    unread: false,
  },
  {
    id: 3,
    name: "Amara Okafor",
    username: "@amarao",
    avatar: "/placeholder.svg?height=40&width=40",
    lastMessage: "Let's schedule a call for tomorrow",
    time: "3h",
    unread: true,
  },
];

const messages = [
  {
    id: 1,
    sender: "Sarah Johnson",
    content: "Hey! How's the new project going?",
    time: "2:30 PM",
    isOwn: false,
  },
  {
    id: 2,
    sender: "You",
    content: "It's going great! Just finished the initial design phase.",
    time: "2:32 PM",
    isOwn: true,
  },
  {
    id: 3,
    sender: "Sarah Johnson",
    content: "That's awesome! Can't wait to see what you've created.",
    time: "2:33 PM",
    isOwn: false,
  },
  {
    id: 4,
    sender: "You",
    content: "I'll share some screenshots with you later today.",
    time: "2:35 PM",
    isOwn: true,
  },
];

export default function MessagesPage() {
  const [selectedConversation, setSelectedConversation] = useState(
    conversations[0]
  );
  const [newMessage, setNewMessage] = useState<string>("");

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      // Handle sending message
      setNewMessage("");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="flex">
        {/* Sidebar intentionally omitted on this client page to avoid importing server-only component */}
 
        {/* Messages Layout */}
        <div className="flex-1 flex border-x h-screen">
          {/* Conversations List */}
          <div className="w-80 border-r">
            {/* Header */}
            <div className="sticky top-0 bg-background border-b p-4">
              <div className="flex items-center justify-between lg:justify-start space-x-3">
                {/* <Bell className="size-6 text-primary hidden lg:block" /> */}
                <h1 className="text-xl font-bold text-foreground hidden lg:block">
                  Messages
                </h1>
                <div className="lg:hidden w-36">
                  <Image src="/images/logo.png" priority={true} alt={`${process.env.NEXT_PUBLIC_APP_NAME} logo`} width={500} height={100}/>
                </div>
                <ThemeToggle className="lg:hidden" />
              </div>
              <div className="relative w-full mt-4">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground size-4" />
                <Input
                  placeholder="Search messages"
                  className="pl-10 w-full bg-muted border-0 focus-visible:ring-2 focus-visible:ring-primary rounded-xs"
                />
              </div>
            </div>

            {/* Conversations */}
            <div className="overflow-y-auto w-full lg:flex-1">
              {conversations.map((conversation) => (
                <div
                  key={conversation.id}
                  // onClick={() => setSelectedConversation(conversation)}
                  className={`p-4 border-b cursor-pointer hover:bg-muted ${
                    selectedConversation.id === conversation.id
                      ? "bg-muted"
                      : ""
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Avatar>
                      <AvatarImage
                        src={conversation.avatar || "/placeholder.svg"}
                        alt={conversation.name}
                      />
                      <AvatarFallback className="bg-muted text-muted-foreground">
                        {conversation.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="font-semibold text-foreground truncate">
                          {conversation.name}
                        </p>
                        <span className="text-sm text-muted-foreground">
                          {conversation.time}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <p className="text-sm text-muted-foreground truncate">
                          {conversation.lastMessage}
                        </p>
                        {conversation.unread && (
                          <div className="size-2 bg-primary rounded-full"></div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Chat Area */}
          <div className="lg:flex-1 flex flex-col">
            {/* Chat Header */}
            <div className="sticky top-0 bg-background border-b p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Avatar>
                    <AvatarImage
                      src={selectedConversation.avatar || "/placeholder.svg"}
                      alt={selectedConversation.name}
                    />
                    <AvatarFallback className="bg-muted text-muted-foreground">
                      {selectedConversation.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-foreground">
                      {selectedConversation.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {selectedConversation.username}
                    </p>
                  </div>
                </div>
                <Button variant="ghost" size="sm" className="cursor-pointer rounded-xs">
                  <MoreHorizontal className="size-4" />
                </Button>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${
                    message.isOwn ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-xs lg:max-w-md px-4 py-2 rounded-xs ${
                      message.isOwn
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-foreground"
                    }`}
                  >
                    <p>{message.content}</p>
                    <p
                      className={`text-xs mt-1 ${
                        message.isOwn
                          ? "text-primary-foreground/70"
                          : "text-muted-foreground"
                      }`}
                    >
                      {message.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Message Input */}
            <div className="border-t p-4">
              <div className="flex items-center space-x-2">
                <Input
                  placeholder="Start a new message"
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  className="flex-1 bg-muted border-0 focus-visible:ring-2 focus-visible:ring-primary rounded-xs"
                />
                <Button
                  onClick={handleSendMessage}
                  disabled={!newMessage.trim()}
                  className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-xs"
                >
                  <Send className="size-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      <div className="lg:hidden">
        <MobileNav activeLink="messages" />
      </div>
    </div>
  );
}
