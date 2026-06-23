import Image from "next/image";
import Link from "next/link";
import { EmailVerificationForm } from "@/components/email-verification-form";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function EmailVerificationPage() {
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
				<Card className="bg-card shadow-lg rounded-lg">
					<CardHeader className="text-center space-y-4">
						<Image
							src={"/images/favicon.png"}
							alt={`${process.env.NEXT_PUBLIC_APP_NAME || "App"} logo`}
							width={64}
							height={64}
							className="size-16 mx-auto"
						/>{" "}
						<div>
							<CardTitle className="text-2xl text-foreground">
								Email Verification
							</CardTitle>
						</div>
					</CardHeader>
					<CardContent>
						<EmailVerificationForm />
					</CardContent>
				</Card>
			</div>
		</div>
	);
}
