import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import Link from "next/link";
import { db } from "@/drizzle"
import { decksTable } from "@/src/db/schema"
import { eq } from "drizzle-orm"
import { verifySession } from "@/lib/dal"

type Deck = typeof decksTable.$inferSelect;

export async function DecksGrid() {
  const { userId } = await verifySession()
  const decks: Deck[] = await db
    .select()
    .from(decksTable)
    .where(eq(decksTable.userId, userId))

  return (
    <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full px-4 justify-items-center">
      {decks.length === 0 ? (
        <Card className="bg-gray-800 text-white text-center rounded-xl border-0">
          <CardHeader>
            <CardTitle className="text-xl font-semibold mb-3">Your Decks</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-zinc-300 mb-4">
              You don&apos;t have any flashcard decks yet.
            </p>
          </CardContent>
        </Card>
      ) : (
        decks.map((deck: Deck) => (
          <Link key={deck.id} href={`/decks/${deck.id}`} className="w-full">
            <Card className="rounded-xl border-0 overflow-hidden h-48 flex flex-col w-full">
              <CardHeader>
                <CardTitle className="text-lg font-semibold">{deck.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-1 justify-center items-center">
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {deck.description || "No description"}
                </p>
              </CardContent>
              <CardFooter>
                <p className="text-xs text-muted-foreground">
                  {new Date((deck.updatedAt ?? deck.createdAt) * 1000).toLocaleDateString()}
                </p>
              </CardFooter>
            </Card>
          </Link>
        ))
      )}
    </div>
  );
}