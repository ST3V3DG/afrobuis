"use client";

import { useEffect } from "react";
import { toast } from "sonner";
import { useAuth } from "@/hooks/use-auth";
import echo from "@/lib/echo";
import type { User } from "@/lib/types";

async function handleNotification(notification: any) {
  const notificationPermission = await Notification.requestPermission();
  if (notificationPermission === "granted") {
    // Show notification
    new Notification("There is a new opportunity for you!", {
      body: notification.message,
      icon: "/images/favicon.png",
      badge: "/images/favicon.png",
      tag: "new-post",
    });
  }
}

function EchoSubscriber({ user }: {user: User}) {
  useEffect(() => {
    if (!user.id) {
      return;
    }

    const channelName = `App.Models.User.${user.id}`;
    const channel = echo.private(channelName);

    console.log(`Subscribing to channel: ${channelName}`);

    channel.notification((notification: any) => {
      // console.log(
      // 	"BroadcastNotificationCreated event received:",
      // 	notification,
      // );

      toast.info(notification.message);

      Notification.requestPermission().then((permission) => {
        alert(permission);
        if (permission === "granted") {
          // Show notification
          new Notification(notification.message);
        }
      });

      handleNotification(notification);
    });

    // Cleanup function to leave the channel when the component unmounts or user changes
    return () => {
      console.log(`Leaving channel: ${channelName}`);
      echo.leave(channelName);
    };
  }, [user.id]);

  return null;
}

export function NotificationListener() {
  const auth = useAuth();

  // The Echo instance is now configured and managed in lib/echo.ts
  // We just need to render the subscriber if the user exists.
  return auth.user ? <EchoSubscriber user={auth.user} /> : null;
}
