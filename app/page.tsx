import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { Spinner } from "@/components/ui/spinner";
import { StyledSignInButton } from "@/components/StyledSignInButton";
import { StyledSignUpButton } from "@/components/StyledSignUpButton";

async function AuthRedirect() {
  const { userId } = await auth();
  if (userId) {
    redirect("/dashboard");
  }
  return null;
}

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 font-sans dark:bg-black p-4">
      <Suspense fallback={<Spinner className="h-8 w-8" />}>
        <AuthRedirect />
      </Suspense>
      <main className="flex flex-col items-center justify-center text-center">
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-zinc-900 dark:text-white">
          FlashyCardy
        </h1>
        <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
          Your personal flashcard platform
        </p>
        <div className="mt-8 flex gap-4">
          <Suspense fallback={<Spinner className="h-6 w-6" />}>
            <StyledSignInButton>Sign in</StyledSignInButton>
            <StyledSignUpButton>Sign up</StyledSignUpButton>
          </Suspense>
        </div>
      </main>
    </div>
  );
}
