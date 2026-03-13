import { redirect } from "next/navigation";
import { ForgotPasswordForm } from "@/components/forgot-password-form";
import { getAuthUser } from "@/server/user";

export default async function ForgotPasswordPage() {
  const authUser = await getAuthUser();
 
	if (!authUser) {
		redirect("/auth/login");
	}
	return (
		<div className="min-h-screen bg-background flex items-center justify-center p-4">
			<div className="w-full max-w-md">
				<ForgotPasswordForm />
			</div>
		</div>
	);
}
