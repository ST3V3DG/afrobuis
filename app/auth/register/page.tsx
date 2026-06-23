import { Globe, Shield, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { UsersForm } from "@/components/users-form";

export default function RegisterPage() {
  return (
    <div className="grid h-svh lg:grid-cols-5">
      <div className="relative h-svh hidden lg:block bg-linear-[150deg,rgb(11,26,56)_0%,rgb(23,58,110)_52%,rgb(39,80,158)_100%] col-span-2 text-white">
        <svg
          aria-hidden="true"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 size-full -z-1 pointer-events-none"
        >
          <defs>
            <pattern
              id="ab-mud"
              width="78"
              height="78"
              patternUnits="userSpaceOnUse"
            >
              <g fill="none" stroke="#FFF7EC" strokeWidth="1.6">
                <path d="M39 8 L70 39 L39 70 L8 39 Z" opacity=".15"></path>
                <path d="M39 22 L56 39 L39 56 L22 39 Z" opacity=".10"></path>
              </g>
              <g fill="#FFF7EC" opacity=".22">
                <circle cx="39" cy="39" r="2"></circle>
                <circle cx="0" cy="0" r="2"></circle>
                <circle cx="78" cy="0" r="2"></circle>
                <circle cx="0" cy="78" r="2"></circle>
                <circle cx="78" cy="78" r="2"></circle>
              </g>
              <g stroke="#FFF7EC" strokeWidth="1.4" opacity=".13">
                <path d="M39 0 v8 M39 70 v8 M0 39 h8 M70 39 h8"></path>
              </g>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#ab-mud)"></rect>
        </svg>
        <div className="grid grid-cols-1 justify-between h-full p-8">
          <Link href="/" className="flex items-center gap-2 font-medium w-44 mb-10 self-start">
            <Image
              src={"/images/full-logo.png"}
              priority={true}
              alt={`${process.env.NEXT_PUBLIC_APP_NAME} logo`}
              width={400}
              height={200}
            />
          </Link>
          <div className="flex flex-col gap-4 items-start">
            <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-2 py-1 backdrop-blur-2xl border border-white/50 text-sm font-bold">
              <span className="size-2 animate-pulse rounded-full bg-green-400 shadow"></span>
              Glad to see you
            </div>
            <h1 className="text-6xl max-w-lg tracking-tighter leading-14 font-bold">
              Join AfroBuss community for free
            </h1>
            <p className="text-gray-300 max-w-lg text-pretty">
              Do not miss any opportunity around you, feel in Russia as you are
              in your home.
            </p>
          </div>
          <div className="flex flex-col gap-4 justify-end">
            <div className="flex items-center gap-2">
              <div className="rounded-lg bg-white/20 p-3 backdrop-blur-2xl border border-white/50">
                <Shield className="size-4" />
              </div>
              <span>Secured connexion</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="rounded-lg bg-white/20 p-3 backdrop-blur-2xl border border-white/50">
                <Users className="size-4" />
              </div>
              <span>Large community</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="rounded-lg bg-white/20 p-3 backdrop-blur-2xl border border-white/50">
                <Globe className="size-4" />
              </div>
              <span>Internationalization</span>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-4 p-6 md:p-8 col-span-3">
        <div className="flex justify-between lg:justify-end items-center">
          <Link href="/" className="flex items-center gap-2 font-medium w-44 lg:hidden">
            <Image
              src={"/images/full-logo.png"}
              priority={true}
              alt={`${process.env.NEXT_PUBLIC_APP_NAME} logo`}
              width={400}
              height={200}
            />
          </Link>
          <ThemeToggle className="" />
        </div>
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-md flex flex-col gap-2">
            <span className="text-sm text-primary uppercase font-bold tracking-tighter">
              Registration
            </span>
            <Card className="border-none p-0 shadow-none">
              <CardHeader className="px-0">
                <CardTitle className="px-0 text-4xl tracking-tighter">
                  Welcome to AfroBuss
                </CardTitle>
                <CardDescription className="px-0">
                  Create a free account and get started.
                </CardDescription>
              </CardHeader>
              <CardContent className="px-0">
                <UsersForm operation="create" />
                <p className="text-sm text-muted-foreground mt-4">
                  Already have an account?{" "}
                  <Link
                    href="/auth/login"
                    className="text-primary hover:underline font-medium"
                  >
                    Sign in
                  </Link>
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
