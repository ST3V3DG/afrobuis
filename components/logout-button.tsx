"use client";

import { logout } from "@/server/user";
import { LogOut } from "lucide-react";
import { Button } from "./ui/button";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function LogoutButton() {
  const router = useRouter();
  const logoutMutation = useMutation({
    mutationFn: async () => {
      logout();
    },
    onSuccess: () => {
      toast.success("Success!", {
        description: "Logged out successfully.",
      });
      router.push("/login");
    },
    onError: (error) => {
      toast.error("Logout failed", {
        description: error.message || "Something went wrong.",
      });
    },
  });

  const handleLogout = () => {
    logoutMutation.mutate();
  };

  return (
    <Button
      onClick={handleLogout}
      className="bg-red-500 text-white w-full flex justify-start p-0"
      disabled={logoutMutation.isPending}
    >
      <LogOut />
      <span>Logout</span>
    </Button>
  );
}
