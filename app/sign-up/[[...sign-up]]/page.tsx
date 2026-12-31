import { SignUp } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { Spinner } from "@/components/ui/spinner";

async function SignUpContent() {
  const { userId } = await auth();
  if (userId) {
    redirect("/dashboard");
  }

  return (
    <Suspense fallback={<Spinner className="h-8 w-8" />}>
      <SignUp forceRedirectUrl="/dashboard" fallbackRedirectUrl="/dashboard" />
    </Suspense>
  );
}

export default function SignUpPage() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <Suspense fallback={<Spinner className="h-8 w-8" />}>
        <SignUpContent />
      </Suspense>
    </div>
  );
}
