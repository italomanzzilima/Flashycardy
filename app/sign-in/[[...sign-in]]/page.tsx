import { SignIn } from "@clerk/nextjs";
import { Suspense } from "react";
import { Spinner } from "@/components/ui/spinner";

export default function SignInPage() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <Suspense fallback={<Spinner className="h-8 w-8" />}>
        <SignIn />
      </Suspense>
    </div>
  );
}
