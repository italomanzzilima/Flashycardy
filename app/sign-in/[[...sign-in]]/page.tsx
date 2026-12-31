import { SignIn } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { Spinner } from "@/components/ui/spinner";

async function SignInContent() {
  const { userId } = await auth();
  if (userId) {
    redirect("/dashboard");
  }

  return (
    <Suspense fallback={<Spinner className="h-8 w-8" />}>
      <SignIn forceRedirectUrl="/dashboard" fallbackRedirectUrl="/dashboard" />
    </Suspense>
  );
}

export default function SignInPage() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <Suspense fallback={<Spinner className="h-8 w-8" />}>
        <SignInContent />
      </Suspense>
    </div>
  );
}
