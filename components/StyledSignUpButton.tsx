import {
  SignUpButton,
} from "@clerk/nextjs";
import { Button } from "@/components/ui/button";

export const StyledSignUpButton = ({ children }: { children: React.ReactNode }) => (
  <SignUpButton mode="modal" forceRedirectUrl="/dashboard" fallbackRedirectUrl="/dashboard">
    <Button className="cursor-pointer px-6 py-6">
      {children}
    </Button>
  </SignUpButton>
);
