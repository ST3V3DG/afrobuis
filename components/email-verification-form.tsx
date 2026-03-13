"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useState } from "react";
import { toast } from "sonner";
import { InputOTPOutlined } from "@/components/input-otp-outline";
import { SubmitButton } from "@/components/submit-button";
import { verifyEmailAction } from "@/server/user";

const initialState = {
  status: "",
  message: "",
  errors: null,
};

export function EmailVerificationForm() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [state, formAction] = useActionState(
    verifyEmailAction,
    initialState as any,
  );

  useEffect(() => {
    if (state.status === "success") {
      toast.success("Email verification successful !", {
        description: state.message,
      });
      router.push("/");
    } else if (state.status === "error" && state.message && !state.errors) {
      toast.error("Email verification failed !", {
        description: state.message,
      });
    }
  }, [state, router]);

  return (
    <form action={formAction} className="space-y-4">
      <div className="space-y-2">
        <InputOTPOutlined
          id="code"
          name="code"
          value={code}
          onChange={setCode}
          onBlur={() => {}}
        />
        {state.errors?.code && (
          <p className="text-sm text-destructive">{state.errors.code[0]}</p>
        )}
      </div>

      <SubmitButton>Verify Email</SubmitButton>

      <div className="mt-6 text-center">
        <p className="text-sm text-muted-foreground">
          <Link
            href="/auth/login"
            className="text-primary hover:underline font-medium"
          >
            Back to login
          </Link>
        </p>
      </div>
    </form>
  );
}
