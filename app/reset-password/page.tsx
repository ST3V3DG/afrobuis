import { redirect } from "next/navigation";
import { Suspense } from "react";
import { Loader } from "@/components/loader";
import { ResetPasswordForm } from "@/components/reset-password-form";
import { getAuthUser } from "@/server/user";

export default async function ResetPasswordPage() {
  const authUser = await getAuthUser();
 
	if (!authUser) {
		redirect("/auth/login");
	}
	return (
		<div className="min-h-screen bg-background flex items-center justify-center p-4">
			<div className="w-full max-w-md">
				<Suspense fallback={<Loader />}>
					<ResetPasswordForm />
				</Suspense>
			</div>
		</div>
	);
}
