import Link from "next/link"
import UsersForm from "@/components/users-form"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function RegisterPage() {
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
                Join {process.env.NEXT_PUBLIC_APP_NAME}
              </CardTitle>
              <CardDescription className="mt-2 text-muted-foreground">
                Create your account to get started
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <UsersForm operation="create" />
            <div className="mt-6 text-center">
              <p className="text-sm text-muted-foreground">
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="text-primary hover:underline font-medium"
                >
                  Sign in
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
