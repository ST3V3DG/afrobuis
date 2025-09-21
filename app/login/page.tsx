import Link from "next/link";
import { LoginForm } from "@/components/login-form";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Suspense } from "react";
import Loader from "@/components/loader";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card className="rounded-xs bg-card shadow-lg">
          <CardHeader className="text-center space-y-4">
            <div className="mx-auto size-16 bg-primary rounded-full flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-xl">
                A
              </span>
            </div>
            <div>
              <CardTitle className="text-2xl text-foreground">
                Welcome back
              </CardTitle>
              <CardDescription className="mt-2 text-muted-foreground">
                Sign in to your {process.env.NEXT_PUBLIC_APP_NAME} account
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <Suspense fallback={<Loader />}>
              <LoginForm />
            </Suspense>
            <div className="mt-6 text-center">
              <p className="text-sm text-muted-foreground">
                Don't have an account?{" "}
                <Link
                  href="/register"
                  className="text-primary hover:underline font-medium"
                >
                  Sign up
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
