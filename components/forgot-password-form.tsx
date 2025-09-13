"use client"

import { useState } from "react"
import { useForm } from "@tanstack/react-form"
import { useMutation } from "@tanstack/react-query"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "sonner"
import Loader from "./loader"
import { ArrowLeft, Mail } from "lucide-react"
import { apiClient } from "@/lib/axios"
import type { AxiosError } from "axios"

export type ForgotPasswordFormData = {
  email: string;
};

export function ForgotPasswordForm() {
  const [emailSent, setEmailSent] = useState(false)

  const forgotPasswordMutation = useMutation({
    mutationFn: async (data: ForgotPasswordFormData) => {
      const response = await apiClient.post("/forgot-password", data)
      return response.data
    },
    onSuccess: () => {
      setEmailSent(true)
      toast.success("Email sent!", {
        description: "Check your email for password reset instructions.",
      })
    },
    onError: (error: AxiosError<{ message: string }>) => {
      toast.error("Error", {
        description: error.response?.data?.message || "Failed to send reset email. Please try again.",
      })
    },
  })

  const form = useForm({
    defaultValues: {
      email: "",
    },
    onSubmit: async ({ value }) => {
      forgotPasswordMutation.mutate(value)
    },
  })

  if (emailSent) {
    return (
      <Card className="bg-card shadow-lg">
        <CardHeader className="text-center space-y-4">
          <div className="mx-auto size-16 bg-primary/10 dark:bg-primary/20 rounded-full flex items-center justify-center">
            <Mail className="size-8 text-primary" />
          </div>
          <div>
            <CardTitle className="text-2xl text-foreground">Check your email</CardTitle>
            <CardDescription className="mt-2 text-muted-foreground">
              We've sent password reset instructions to your email address.
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="text-center text-sm text-muted-foreground">
            Didn't receive the email? Check your spam folder or{" "}
            <Button
              variant="link"
              className="p-0 h-auto font-normal text-primary hover:text-primary/80"
              onClick={() => setEmailSent(false)}
            >
              try again
            </Button>
          </div>
          <Button asChild className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
            <Link href="/login">
              <ArrowLeft className="size-4 mr-2" />
              Back to login
            </Link>
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="rounded-xs bg-card shadow-lg">
      <CardHeader className="text-center space-y-4">
        <div className="mx-auto size-16 bg-primary rounded-full flex items-center justify-center">
          <span className="text-primary-foreground font-bold text-xl">A</span>
        </div>
        <div>
          <CardTitle className="text-2xl text-foreground">Forgot your password?</CardTitle>
          <CardDescription className="mt-2 text-muted-foreground">
            Enter your email address and we'll send you a link to reset your password.
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <form
          onSubmit={(e) => {
            e.preventDefault()
            e.stopPropagation()
            form.handleSubmit()
          }}
          className="space-y-4"
        >
          <form.Field
            name="email"
            validators={{
              onChange: ({ value }) => {
                if (!value) return "Email is required"
                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
                  return "Please enter a valid email address"
                }
                return undefined
              },
            }}
          >
            {(field) => (
              <div className="space-y-2">
                <Label htmlFor={field.name} className="text-foreground">
                  Email
                </Label>
                <Input
                  id={field.name}
                  name={field.name}
                  value={field.state.value}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(e.target.value)}
                  type="email"
                  placeholder="Enter your email address"
                  className={`bg-background border-input text-foreground placeholder:text-muted-foreground rounded-xs ${
                    field.state.meta.errors.length > 0 ? "border-destructive" : ""
                  }`}
                />
                {field.state.meta.errors.length > 0 && (
                  <p className="text-sm text-destructive">{field.state.meta.errors[0]}</p>
                )}
              </div>
            )}
          </form.Field>

          <Button
            type="submit"
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-xs cursor-pointer"
            disabled={forgotPasswordMutation.isPending}
          >
            {forgotPasswordMutation.isPending ? (
              <>
                <Loader size="sm" />
                Sending...
              </>
            ) : (
              "Send reset link"
            )}
          </Button>

          <div className="text-center">
            <Button asChild variant="link" className="text-sm text-muted-foreground hover:text-foreground">
              <Link href="/login">
                <ArrowLeft className="size-4 mr-1" />
                Back to login
              </Link>
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
