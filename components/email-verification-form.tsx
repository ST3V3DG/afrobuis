"use client";

import { Link } from "lucide-react";
import { Button } from "./ui/button";
import { useForm } from "@tanstack/react-form";
import { useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { toast } from "sonner";
import InputOTPOutlined from "./input-otp-outline";
import Loader from "./loader";
import { verifyEmail } from "@/server/user";
import { getCookie } from "@/lib/helpers";
import { useRouter } from "next/navigation";
import { EmailVerificationFormData } from "@/lib/types";

export default function EmailVerificationForm() {
  const router = useRouter();
  const verifyEmailMutation = useMutation({
    mutationFn: async (data: EmailVerificationFormData) => {
      const response = await verifyEmail(data);
      return response;
    },
    onSuccess: (response) => {
      if (response.status === "success") {
        toast.success("Email verification successful !", {
          description:
            response.message || "Your email is now verified. You will be redirected to the home page.",
        });
        router.push("/");
      } else {
        toast.error("Email verification failed !", {
          description:
            response.message || "Unable to verify your email. Please check the code and try again.",
        });
      }
    },
    onError: (error: AxiosError<{ message: string }>) => {
      toast.error("Operation failed !", {
        description: error.response?.data?.message || "Oops! Something went wrong. Please try again.",
      });
    },
  });

  const form = useForm({
    defaultValues: {
      code: "",
    },
    onSubmit: async ({ value }) => {
      verifyEmailMutation.mutate({ ...value, user_id: Number(getCookie("user_id")) });
    },
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        e.stopPropagation();
        form.handleSubmit();
      }}
      className="space-y-4"
    >
      <form.Field
        name="code"
        validators={{
          onChange: ({ value }) => {
            if (!value) return "The code is required";
            if (value.length < 6)
              return "The code must be at least 6 characters";
            return undefined;
          },
        }}
      >
        {(field) => (
          <div className="space-y-2">
            <InputOTPOutlined
              id={field.name}
              name={field.name}
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(value) => field.handleChange(value)}
            />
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
        disabled={verifyEmailMutation.isPending}
      >
        {verifyEmailMutation.isPending ? <Loader size="sm" /> : "Verify Email"}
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
  );
}
