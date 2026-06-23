"use client";

import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { useActionState, useEffect } from "react";
import { toast } from "sonner";
import { SubmitButton } from "@/components/submit-button";
import { logoutAction } from "@/server/user";
import { useAuthStore } from "@/state/user-store";

const initialState = {
	status: "",
	message: "",
};

export function LogoutButton({ className }: { className?: string }) {
	const router = useRouter();
	const [state, formAction] = useActionState(logoutAction, initialState);
	const setUser = useAuthStore((state) => state.setUser);
	const setToken = useAuthStore((state) => state.setToken);

	useEffect(() => {
		if (state.status === "success") {
			toast.success("Success!", {
				description: state.message,
			});
			setUser(null);
			setToken(null);
			router.push("/login");
		} else if (state.status === "error" && state.message) {
			toast.error("Logout failed", {
				description: state.message,
			});
		}
	}, [state, router, setUser, setToken]);

	return (
		<form action={formAction} className={className}>
			<SubmitButton className="bg-destructive hover:bg-destructive/80 flex justify-start items-center px-2 rounded-lg">
				<LogOut className="size-5 stroke-white" />
				<span>Logout</span>
			</SubmitButton>
		</form>
	);
}
