import Image from "next/image";
import { Header } from "@/components/header";
import type { Post } from "@/lib/types";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { cn } from "@/lib/utils";
import { formatDistanceToNow } from "date-fns";
import { ContactButton } from "./contact-button";

export function PostDetails({ post }: { post: Post }) {
  return (
    <div className="col-span-full lg:col-span-2 lg:col-start-2 lg:col-end-4 border-x row-start-1 grid grid-rows-[auto_1fr_auto]">
      {/* Header */}
      <Header title={post.title ?? "Post details"} />

      {/* Content */}
      <div className="flex flex-col gap-10 mb-12">
        <div className="flex flex-col gap-4">
          <div className="max-h-120 overflow-hidden">
            <Image
              src={
                post.images && post.images?.length > 0
                  ? `${process.env.NEXT_PUBLIC_API_BASE_URL}${post.images?.[0]?.path}`
                  : `${process.env.NEXT_PUBLIC_BASE_URL}/images/favicon.png`
              }
              alt={`post ${post.id} image`}
              width={200}
              height={200}
              className="size-full object-cover"
            />
          </div>
          <p className="text-lg font-bold px-4">
            {`${post.unit_price ?? 0} ${post.currency ?? "RUB"}`}
          </p>
          <p className="px-4">{post.content}</p>
        </div>

        <div className="px-4 flex flex-col gap-4">
          <h2 className="text-xl font-bold">User info</h2>
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <Avatar className={cn("border border-border/50 size-10")}>
                <AvatarImage
                  src={post.user?.profile_photo_path}
                  alt={`${post.user?.name}'s avatar`}
                />
                <AvatarFallback className="bg-primary/10 text-primary font-semibold uppercase">
                  {post.user?.name
                    ?.split(" ")
                    .map((chunk) => chunk[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <p>
                {post.user?.name}
                <br />
                <span className="text-sm">
                  {post.user?.created_at
                    ? `Since ${formatDistanceToNow(post.user?.created_at, {
                        addSuffix: true,
                      })}`
                    : ""}
                </span>
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <p>Email: {post.user?.email}</p>
              <p>Phone Number: {post.user?.phone}</p>
              <p>Address: {post.user?.adresse}</p>
            </div>
          </div>
        </div>
      </div>

      <ContactButton phone={post.user?.phone ?? ""} email={post.user?.email} address={post.user?.adresse} />
    </div>
  );
}
