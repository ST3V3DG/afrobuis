import Image from "next/image";
import Link from "next/link";
import { ForgotPasswordForm } from "@/components/forgot-password-form";

export default function ForgotPasswordPage() {
	return (
		<div className="h-svh bg-background flex items-center justify-center p-4 relative">
  		<Link href="/" className="flex items-center gap-2 font-medium w-44 absolute top-8 left-8">
        <Image
          src={"/images/full-logo.png"}
          priority={true}
          alt={`${process.env.NEXT_PUBLIC_APP_NAME} logo`}
          width={400}
          height={200}
        />
      </Link>
			<div className="w-full max-w-md">
				<ForgotPasswordForm />
			</div>
		</div>
	);
}
