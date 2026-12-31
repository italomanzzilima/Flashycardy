import { auth } from "@clerk/nextjs/server";
import { cache } from "react";

/**
 * Verifies the current user's session and returns the authenticated userId.
 * Unauthenticated users are redirected to sign in. Memoized per render pass.
 */
export const verifySession = cache(async () => {
  const { userId, redirectToSignIn } = await auth();

  if (!userId) {
    return redirectToSignIn();
  }

  return { isAuth: true as const, userId };
});
