"use client";

import { useForm } from "@tanstack/react-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "sonner";
import Loader from "./loader";
import { useMutation } from "@tanstack/react-query";
import { registerUser, updateUser } from "../server/user";
import { Label } from "./ui/label";
import type { AxiosError } from "axios";
import { User } from "@/lib/types";
import { apiClient } from "@/lib/axios";
import { useRouter } from "next/navigation";

export type UserFormProps = {
  data?: User;
  operation: "create" | "update";
};

export type CreateUserFormData = {
  name: string;
  email: string;
  phone: string;
  adresse: string;
  password: string;
  password_confirmation: string;
};

export type UpdateUserFormData = {
  id: string;
  name: string;
  email: string;
  password?: string;
  password_confirmation?: string;
};

export default function UsersForm({ data, operation }: UserFormProps) {
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  const createMutation = useMutation({
    mutationFn: async (data: CreateUserFormData) => {
      const response = await apiClient.post("/v1/auth/register", data);
      return response.data;
    },
    onSuccess: (response) => {
      if (response.status === "success") {
        toast.success("Success!", {
          description: "User created successfully.",
        });
        // Reset form after successful creation
        form.reset();
        document.cookie = `user_id=${response.data.user_id}`;
        router.push("/email-verification");
      }
    },
    onError: (error: AxiosError<{ message: string }>) => {
      toast.error("Operation failed", {
        description: error.message || "Failed to register the user.",
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async (data: UpdateUserFormData) => {
      return await updateUser(data);
    },
    onSuccess: () => {
      toast.success("Success!", {
        description: "User updated successfully.",
      });
    },
    onError: (error: AxiosError<{ message: string }>) => {
      toast.error("Operation failed", {
        description: error.response?.data?.message,
      });
    },
  });

  const form = useForm({
    defaultValues: {
      name: data?.name ?? "",
      email: data?.email ?? "",
      phone: data?.phone ?? "",
      adresse: data?.adresse ?? "",
      password: "",
      password_confirmation: "",
    },
    onSubmit: async (value) => {
      if (operation === "update") {
        if (!data || typeof data.id !== "number") {
          toast.error("Error!", {
            description: "User ID is missing for update.",
          });
          return;
        }

        updateMutation.mutate({
          id: String(data.id),
          name: value.value.name,
          email: value.value.email,
          password: value.value.password,
          password_confirmation: value.value.password_confirmation,
        });
      } else if (operation === "create") {
        createMutation.mutate({
          name: value.value.name,
          email: value.value.email,
          phone: value.value.phone,
          adresse: value.value.adresse,
          password: value.value.password,
          password_confirmation: value.value.password_confirmation,
        });
      }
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
        name="name"
        validators={{
          onSubmitAsync: async ({ value }) =>
            !value
              ? "The name field is required"
              : value.length < 4
                ? "The name field should have minimum 4 characters"
                : undefined,
        }}
      >
        {(field) => (
          <div className="space-y-2">
            <Label htmlFor={field.name}>Name:</Label>
            <Input
              placeholder="Enter the username"
              id={field.name}
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(e) => field.handleChange(e.target.value)}
              className="rounded-xs"
            />
            {!field.state.meta.isValid && (
              <p className="text-sm text-red-500/90">
                {field.state.meta.errors.join(", ")}
              </p>
            )}
          </div>
        )}
      </form.Field>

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
            <Label htmlFor={field.name}>Email:</Label>
            <Input
              placeholder="Enter the user email address"
              id={field.name}
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(e) => field.handleChange(e.target.value)}
              className="rounded-xs"
            />
            {!field.state.meta.isValid && (
              <p className="text-sm text-red-500/90">
                {field.state.meta.errors.join(", ")}
              </p>
            )}
          </div>
        )}
      </form.Field>

      <form.Field
        name="phone"
        // validators={{
        //   onSubmitAsync: async ({ value }) =>
        //     !value
        //       ? "The phone field is required"
        //       : !/\S+@\S+\.\S+/.test(value)
        //       ? "Enter a valid phone"
        //       : undefined,
        // }}
      >
        {(field) => (
          <div className="space-y-2">
            <Label htmlFor={field.name}>Phone:</Label>
            <Input
              placeholder="Enter the user phone adresse"
              id={field.name}
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(e) => field.handleChange(e.target.value)}
              className="rounded-xs"
            />
            {!field.state.meta.isValid && (
              <p className="text-sm text-red-500/90">
                {field.state.meta.errors.join(", ")}
              </p>
            )}
          </div>
        )}
      </form.Field>

      <form.Field
        name="adresse"
        // validators={{
        //   onSubmitAsync: async ({ value }) =>
        //     !value
        //       ? "The adresse field is required"
        //       : !/\S+@\S+\.\S+/.test(value)
        //       ? "Enter a valid adresse"
        //       : undefined,
        // }}
      >
        {(field) => (
          <div className="space-y-2">
            <Label htmlFor={field.name}>Adresse:</Label>
            <Input
              placeholder="Enter the user adresse"
              id={field.name}
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(e) => field.handleChange(e.target.value)}
              className="rounded-xs"
            />
            {!field.state.meta.isValid && (
              <p className="text-sm text-red-500/90">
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
            !value && operation === "create"
              ? "The password field is required"
              : value && value.length < 8
                ? "The password field should have minimum 8 characters"
                : undefined,
        }}
      >
        {(field) => (
          <div className="space-y-2">
            <Label htmlFor={field.name}>Password:</Label>
            <div className="relative w-full">
              <Input
                placeholder="Enter the password"
                id={field.name}
                type={showPassword ? "text" : "password"}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                className="rounded-xs"
              />
              <button
                type="button"
                className="flex absolute inset-y-0 right-0 items-center px-3 hover:cursor-pointer"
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
              <p className="text-sm text-red-500/90">
                {field.state.meta.errors.join(", ")}
              </p>
            )}
          </div>
        )}
      </form.Field>

      <form.Field
        name="password_confirmation"
        validators={{
          onChangeListenTo: ["password"],
          onChange: ({ value, fieldApi }) => {
            const password = fieldApi.form.getFieldValue("password");

            if (!password) return undefined; // No validation if password is empty

            if (!value && operation === "create") {
              return "The password confirmation field is required";
            }

            if (value && value.length < 8) {
              return "Password confirmation must be at least 8 characters";
            }

            if (value !== password) {
              return "Passwords do not match";
            }

            return undefined;
          },
        }}
      >
        {(field) => (
          <div className="space-y-2">
            <Label htmlFor={field.name}>Password confirmation:</Label>
            <div className="relative w-full">
              <Input
                placeholder="Confirm the password"
                id={field.name}
                type={showPassword ? "text" : "password"}
                value={field.state.value}
                onBlur={field.handleBlur}
                onChange={(e) => field.handleChange(e.target.value)}
                className="rounded-xs"
              />
              <button
                type="button"
                className="flex absolute inset-y-0 right-0 items-center px-3 hover:cursor-pointer"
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
              <p className="text-sm text-red-500/90">
                {field.state.meta.errors.join(", ")}
              </p>
            )}
          </div>
        )}
      </form.Field>

      <Button
        className="w-full rounded-xs cursor-pointer"
        type="submit"
        disabled={createMutation.isPending || updateMutation.isPending}
      >
        {createMutation.isPending || updateMutation.isPending ? (
          <Loader size="sm" />
        ) : operation === "create" ? (
          "Create User"
        ) : (
          "Update User"
        )}
      </Button>
    </form>
  );
}
