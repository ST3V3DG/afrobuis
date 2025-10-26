import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import EmailVerificationForm from "@/components/email-verification-form";
import Image from "next/image";

export default function EmailVerificationPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card className="bg-card shadow-lg rounded-xs">
          <CardHeader className="text-center space-y-4">
            <Image src={"/images/favicon.png"} alt={`${process.env.NEXT_PUBLIC_APP_NAME || 'App'} logo`} width={64} height={64} className="size-16 mx-auto"/>            <div>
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
