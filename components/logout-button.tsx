"use client";

import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { useActionState, useEffect } from "react";
import { toast } from "sonner";
import { SubmitButton } from "@/components/submit-button";
import { logoutAction } from "@/server/user";

const initialState = {
	status: "",
	message: "",
};

export function LogoutButton({ className }: { className?: string }) {
	const router = useRouter();
	const [state, formAction] = useActionState(logoutAction, initialState);

	useEffect(() => {
		if (state.status === "success") {
			toast.success("Success!", {
				description: state.message,
			});
			router.push("/login");
		} else if (state.status === "error" && state.message) {
			toast.error("Logout failed", {
				description: state.message,
			});
		}
	}, [state, router]);

	return (
		<form action={formAction} className={className}>
			<SubmitButton className="bg-red-500 hover:bg-red-500/80 flex justify-start">
				<LogOut className="text-white" />
				<span>Logout</span>
			</SubmitButton>
		</form>
	);
}
