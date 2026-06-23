"use client";

import { Eye, EyeOff } from "lucide-react";
import { useRouter } from "next/navigation";
import { useActionState, useEffect, useState } from "react";
import { toast } from "sonner";
import { SubmitButton } from "@/components/submit-button";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { UserFormProps } from "@/lib/types";
import { setCookie } from "@/lib/utils";
import { registerUserAction, updateUserAction } from "@/server/user";

const initialState = {
  status: "",
  message: "",
  data: null,
  errors: null,
};

export function UsersForm({ data, operation }: UserFormProps) {
  const router = useRouter();
  const action = operation === "create" ? registerUserAction : updateUserAction;
  const [state, formAction] = useActionState(action, initialState as any);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  useEffect(() => {
    if (state.status === "success") {
      toast.success("Success!", { description: state.message });
      if (operation === "create" && state.data?.user_id) {
        setCookie("user_id", state.data.user_id);
        router.push("/auth/email-verification");
      }
    } else if (state.status === "error" && state.message && !state.errors) {
      toast.error("Operation failed!", { description: state.message });
    }
  }, [state, router, operation]);

  return (
    <form action={formAction} className="space-y-4 lg:px-0">
      {operation === "update" && data?.id && (
        <Input type="hidden" name="id" value={data.id} />
      )}
      <div className="space-y-2 **:rounded-lg ">
        <Label className="block" htmlFor="name">
          Name<span className="text-destructive">*</span>
        </Label>
        <Input
          id="name"
          name="name"
          placeholder="Enter your full name"
          defaultValue={data?.name}
          required
        />
        {state.errors?.name && (
          <p className="text-sm text-destructive">{state.errors.name[0]}</p>
        )}
      </div>
      <div className="space-y-2 **:rounded-lg ">
        <Label className="block" htmlFor="email">
          Email<span className="text-destructive">*</span>
        </Label>
        <Input
          id="email"
          name="email"
          type="email"
          placeholder="Enter your email address"
          defaultValue={data?.email}
          required
        />
        {state.errors?.email && (
          <p className="text-sm text-destructive">{state.errors.email[0]}</p>
        )}
      </div>

      <div className="grid lg:grid-cols-2 gap-4">
        <div className="space-y-2 **:rounded-lg ">
          <Label className="block" htmlFor="phone">
            Phone<span className="text-destructive">*</span>
          </Label>
          <Input
            id="phone"
            name="phone"
            placeholder="Enter your phone number"
            defaultValue={data?.phone}
          />
          {state.errors?.phone && (
            <p className="text-sm text-destructive">{state.errors.phone[0]}</p>
          )}
        </div>
        <div className="space-y-2 **:rounded-lg ">
          <Label className="block" htmlFor="adresse">
            Address<span className="text-destructive">*</span>
          </Label>
          <Input
            id="adresse"
            name="adresse"
            placeholder="Enter your address"
            defaultValue={data?.adresse}
          />
          {state.errors?.adresse && (
            <p className="text-sm text-destructive">
              {state.errors.adresse[0]}
            </p>
          )}
        </div>
      </div>

      {operation === "update" && <div className="space-y-2 **:rounded-lg ">
				<Label className="block" htmlFor="bio">Bio:</Label>
				<Textarea
					id="bio"
					name="bio"
					placeholder="Tell us a little bit about yourself"
					defaultValue={data?.bio}
				/>
				{state.errors?.bio && (
					<p className="text-sm text-destructive">
						{state.errors.bio[0]}
					</p>
				)}
			</div>}

      <div className="grid lg:grid-cols-2 gap-4">
        {/* Password Field */}
        <div className="space-y-2 **:rounded-lg ">
          <Label className="block" htmlFor="password">
            Password<span className="text-destructive">*</span>
          </Label>
          <div className="relative w-full">
            <Input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter a password"
              required={operation === "create"}
            />
            <Button
              variant="ghost"
              type="button"
              className="flex absolute inset-y-0 right-0 items-center px-3 cursor-pointer"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <EyeOff className="size-4" />
              ) : (
                <Eye className="size-4" />
              )}
            </Button>
          </div>
          {state.errors?.password && (
            <p className="text-sm text-destructive">
              {state.errors.password[0]}
            </p>
          )}
        </div>

        {/* Confirm Password Field */}
        <div className="space-y-2 **:rounded-lg">
          <Label className="block" htmlFor="password_confirmation">
            Password confirmation<span className="text-destructive">*</span>
          </Label>
          <div className="relative w-full">
            <Input
              id="password_confirmation"
              name="password_confirmation"
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirm your password"
            />
            <Button
              variant="ghost"
              type="button"
              className="flex absolute inset-y-0 right-0 items-center px-3 cursor-pointer"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              {showConfirmPassword ? (
                <EyeOff className="size-4" />
              ) : (
                <Eye className="size-4" />
              )}
            </Button>
          </div>
          {state.errors?.password_confirmation && (
            <p className="text-sm text-destructive">
              {state.errors.password_confirmation[0]}
            </p>
          )}
        </div>
      </div>

      <SubmitButton>
        {operation === "create" ? "Create Account" : "Update Account"}
      </SubmitButton>
    </form>
  );
}
