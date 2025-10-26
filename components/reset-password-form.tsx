"use client";

import { useState } from "react";
import { useForm } from "@tanstack/react-form";
import { useMutation } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import Loader from "./loader";
import { Eye, EyeOff, CheckCircle } from "lucide-react";
import type { AxiosError } from "axios";
import { resetPassword } from "@/server/user";
import Image from "next/image";
import { ResetPasswordFormData } from "@/lib/types";

export function ResetPasswordForm() {
  const searchParams = useSearchParams();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [resetSuccess, setResetSuccess] = useState(false);

  const token = searchParams.get("token");
  const email = searchParams.get("email");

  const resetPasswordMutation = useMutation({
    mutationFn: async (data: ResetPasswordFormData) => {
      const response = await resetPassword({
        data,
        email: email!,
        // token: token!,
      });
      return response;
    },
    onSuccess: (response) => {
      if (response.status === "success") {
        setResetSuccess(true);
        toast.success("Password reset successful!", {
          description:
            response.message || "Your password has been updated. You can now log in with your new password.",
        });
      } else {
        setResetSuccess(false);
        toast.error("Password reset failed !", {
          description:
            response.message || "Failed to reset password.",
        });
      }
    },
    onError: (error: AxiosError<{ message: string }>) => {
      toast.error("Operation failed !", {
        description:
          error.message ||
          "Oops ! Something went wrong. Try again please.",
      });
    },
  });

  const form = useForm({
    defaultValues: {
      password: "",
      password_confirmation: "",
    },
    onSubmit: async ({ value }) => {
      resetPasswordMutation.mutate(value);
    },
  });

  if (!token || !email) {
    return (
      <Card className="bg-card shadow-lg rounded-xs">
        <CardHeader className="text-center">
        <Image src={"images/favicon.png"} alt={`${process.env.NEXT_PUBLIC_APP_NAME} logo`} width={500} height={100} className="size-16 mx-auto"/>
          <CardTitle className="text-2xl text-foreground">
            Invalid Reset Link
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            This password reset link is invalid or has expired.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button
            asChild
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-xs cursor-pointer"
          >
            <Link href="/forgot-password">Request new reset link</Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (resetSuccess) {
    return (
      <Card className="bg-card shadow-lg rounded-xs">
        <CardHeader className="text-center space-y-4">
        <Image src={"images/favicon.png"} alt={`${process.env.NEXT_PUBLIC_APP_NAME} logo`} width={500} height={100} className="size-16 mx-auto"/>
          <div className="mx-auto size-16 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center">
            <CheckCircle className="size-8 text-green-600 dark:text-green-400" />
          </div>
          <div>
            <CardTitle className="text-2xl text-foreground">
              Password Reset Complete
            </CardTitle>
            <CardDescription className="mt-2 text-muted-foreground">
              Your password has been successfully updated. You can now log in
              with your new password.
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <Button
            asChild
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-xs cursor-pointer"
          >
            <Link href="/login">Continue to login</Link>
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-card shadow-lg rounded-xs">
      <CardHeader className="text-center space-y-4">
        <Image src={"images/favicon.png"} alt={`${process.env.NEXT_PUBLIC_APP_NAME} logo`} width={500} height={100} className="size-16 mx-auto"/>
        <div>
          <CardTitle className="text-2xl text-foreground">
            Reset your password
          </CardTitle>
          <CardDescription className="mt-2 text-muted-foreground">
            Enter your new password below.
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            e.stopPropagation();
            form.handleSubmit();
          }}
          className="space-y-4"
        >
          <form.Field
            name="password"
            validators={{
              onChange: ({ value }) => {
                if (!value) return "Password is required";
                if (value.length < 8)
                  return "Password must be at least 8 characters";
                return undefined;
              },
            }}
          >
            {(field) => (
              <div className="space-y-2">
                <Label htmlFor={field.name} className="text-foreground">
                  New Password
                </Label>
                <div className="relative">
                  <Input
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your new password"
                    className={`bg-background border-input text-foreground placeholder:text-muted-foreground pr-10 rounded-xs ${
                      field.state.meta.errors.length > 0
                        ? "border-destructive"
                        : ""
                    }`}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent text-muted-foreground hover:text-foreground"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="size-4" />
                    ) : (
                      <Eye className="size-4" />
                    )}
                  </Button>
                </div>
                {field.state.meta.errors.length > 0 && (
                  <p className="text-sm text-destructive">
                    {field.state.meta.errors[0]}
                  </p>
                )}
              </div>
            )}
          </form.Field>

          <form.Field
            name="password_confirmation"
            validators={{
              onChange: ({ value, fieldApi }) => {
                if (!value) return "Please confirm your password";
                const password = fieldApi.form.getFieldValue("password");
                if (value !== password) return "Passwords do not match";
                return undefined;
              },
            }}
          >
            {(field) => (
              <div className="space-y-2">
                <Label htmlFor={field.name} className="text-foreground">
                  Confirm New Password
                </Label>
                <div className="relative">
                  <Input
                    id={field.name}
                    name={field.name}
                    value={field.state.value}
                    onBlur={field.handleBlur}
                    onChange={(e) => field.handleChange(e.target.value)}
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Confirm your new password"
                    className={`bg-background border-input text-foreground placeholder:text-muted-foreground pr-10 rounded-xs ${
                      field.state.meta.errors.length > 0
                        ? "border-destructive"
                        : ""
                    }`}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent text-muted-foreground hover:text-foreground"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? (
                      <EyeOff className="size-4" />
                    ) : (
                      <Eye className="size-4" />
                    )}
                  </Button>
                </div>
                {field.state.meta.errors.length > 0 && (
                  <p className="text-sm text-destructive">
                    {field.state.meta.errors[0]}
                  </p>
                )}
              </div>
            )}
          </form.Field>

          <Button
            type="submit"
            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-xs cursor-pointer"
            disabled={resetPasswordMutation.isPending}
          >
            {resetPasswordMutation.isPending ? (
              <>
                <Loader size="sm" />
                Updating password...
              </>
            ) : (
              "Update password"
            )}
          </Button>

          <div className="text-center">
            <Button
              asChild
              variant="link"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              <Link href="/login">Back to login</Link>
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
