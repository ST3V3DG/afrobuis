"use client";

import { useMutation } from "@tanstack/react-query";
import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { logout } from "@/server/user";

export function LogoutButton() {
	const router = useRouter();
	const logoutMutation = useMutation({
		mutationFn: async () => {
			const response = await logout();
			return response;
		},
		onSuccess: (response) => {
			if (response.status === "success") {
				toast.success("Success!", {
					description: "Logged out successfully.",
				});
				router.push("/login");
			} else {
				toast.error("Logout failed", {
					description: response.message || "Logout process failed.",
				});
			}
		},
		onError: (error) => {
			toast.error("Operation failed !", {
				description:
					error.message ||
					"Oops ! Something went wrong. Try again please.",
			});
		},
	});

	return (
		<Button
			onClick={() => logoutMutation.mutate()}
			className="bg-red-500 hover:bg-red-500/80 text-white w-full flex justify-start p-0"
			disabled={logoutMutation.isPending}
		>
			<LogOut />
			<span>Logout</span>
		</Button>
	);
}
