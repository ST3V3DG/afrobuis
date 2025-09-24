import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import EmailVerificationForm from "@/components/email-verification-form";

export default function EmailVerificationPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <Card className="bg-card shadow-lg rounded-xs">
          <CardHeader className="text-center space-y-4">
            <div className="mx-auto size-16 bg-primary rounded-full flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-xl">
                A
              </span>
            </div>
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
