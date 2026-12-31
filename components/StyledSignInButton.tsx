import {
  SignInButton,
} from "@clerk/nextjs";
import { Button } from "@/components/ui/button";

export const StyledSignInButton = ({ children }: { children: React.ReactNode }) => (
  <SignInButton mode="modal" forceRedirectUrl="/dashboard" fallbackRedirectUrl="/dashboard">
    <Button variant="outline" className="cursor-pointer px-6 py-6">
      {children}
    </Button>
  </SignInButton>
);
