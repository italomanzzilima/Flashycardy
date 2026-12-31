import { clerkMiddleware } from "@clerk/nextjs/server";

// Clerk's default clock skew tolerance is 5s. Allow a wider window so moderate
// local clock drift does not cause freshly issued session tokens (nbf/iat) to fail.
const clockSkewOptions = {
  clockSkewInMs: 60_000,
};

// Runs Clerk's session middleware so `auth()` works in pages, layouts, and
// Server Functions. Authorization itself is enforced per resource (see lib/dal.ts).
export default clerkMiddleware({
  ...clockSkewOptions,
});

export const config = {
  matcher: [
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    "/(api|trpc)(.*)",
  ],
};
