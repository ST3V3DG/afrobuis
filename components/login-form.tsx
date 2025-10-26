"use client";

import Link from "next/link";
import { useForm } from "@tanstack/react-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import Loader from "./loader";
import { useMutation } from "@tanstack/react-query";
import { Label } from "./ui/label";
import type { AxiosError } from "axios";
import { useRouter, useSearchParams } from "next/navigation";
import { login } from "@/server/user";
import { LoginFormData } from "@/lib/types";
import { useUserStore } from "@/state/use-store";

export function LoginForm() {
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const searchParams = useSearchParams();
  const returnTo = searchParams.get("returnTo") || "/";
  const router = useRouter();
  const { setUser } = useUserStore();

  const loginMutation = useMutation({
    mutationFn: async (data: LoginFormData) => {
      const response = await login(data);
      return response;
    },
    onSuccess: (response) => {
      if (response.status === 'success') {
        setUser(response.data.user);
        const encodedToken = encodeURIComponent(response.data.access_token);
        const cookieFlags = [
          "Path=/",
          "SameSite=Lax",
          window.location.protocol === "https:" ? "Secure" : undefined,
        ]
          .filter(Boolean)
          .join("; ");
        document.cookie = `token=${encodedToken}; ${cookieFlags}`;
        toast.success("Success!", {
          description: "User logged in successfully.",
        });
        router.push(String(returnTo));    
      } else {
        toast.error("Login failed", {
          description: response.message || "Invalid credentials.",
        });
      }
    },
    onError: (error: AxiosError<{ message: string }>) => {
      toast.error("Operation failed !", {
        description: error.message || "Oops ! Something went wrong. Try again please.",
      });
    },
  });

  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    onSubmit: async (value) => {
      loginMutation.mutate({
        email: value.value.email,
        password: value.value.password,
      });
    },
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        form.handleSubmit();
      }}
      className="space-y-4"
    >
      <form.Field
        name="email"
        validators={{
          onSubmitAsync: async ({ value }) =>
            !value
              ? "The email field is required"
              : !/\S+@\S+\.\S+/.test(value)
                ? "Enter a valid email"
                : undefined,
        }}
      >
        {(field) => (
          <div className="space-y-2">
            <Label htmlFor={field.name} className="text-foreground">
              Email:
            </Label>
            <Input
              placeholder="Enter your email address"
              id={field.name}
              type="email"
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(e) => field.handleChange(e.target.value)}
              className={`bg-background border-input text-foreground placeholder:text-muted-foreground rounded-xs ${
                !field.state.meta.isValid ? "border-destructive" : ""
              }`}
            />
            {!field.state.meta.isValid && (
              <p className="text-sm text-destructive">
                {field.state.meta.errors.join(", ")}
              </p>
            )}
          </div>
        )}
      </form.Field>

      <form.Field
        name="password"
        validators={{
          onSubmitAsync: async ({ value }) =>
            !value ? "The password field is required" : undefined,
        }}
      >
        {(field) => (
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor={field.name} className="text-foreground">
                Password:
              </Label>
              <Link
                href="/forgot-password"
                className="text-sm text-primary hover:text-primary/80 hover:underline"
              >
                Forgot password?
              </Link>
            </div>
            <div className="relative w-full">
              <Input
                placeholder="Enter your password"
                id={field.name}
                type={showPassword ? "text" : "password"}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                className={`bg-background border-input text-foreground placeholder:text-muted-foreground pr-10 rounded-xs ${
                  !field.state.meta.isValid ? "border-destructive" : ""
                }`}
              />
              <button
                type="button"
                className="flex absolute inset-y-0 right-0 items-center px-3 hover:cursor-pointer text-muted-foreground hover:text-foreground"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? (
                  <EyeOff className="size-4" />
                ) : (
                  <Eye className="size-4" />
                )}
              </button>
            </div>
            {!field.state.meta.isValid && (
              <p className="text-sm text-destructive">
                {field.state.meta.errors.join(", ")}
              </p>
            )}
          </div>
        )}
      </form.Field>

      <Button
        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground cursor-pointer rounded-xs"
        type="submit"
        disabled={loginMutation.isPending}
      >
        {loginMutation.isPending ? <Loader size="sm" /> : "Sign In"}
      </Button>
    </form>
  );
}
