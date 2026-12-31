import { notFound } from "next/navigation"
import { verifySession } from "@/lib/dal"
import { db } from "@/drizzle"
import { decksTable, cardsTable } from "@/src/db/schema"
import { eq } from "drizzle-orm"
import Link from "next/link"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"

export async function DeckContent({ deckId }: { deckId: number }) {
  const { userId } = await verifySession()

  // Ownership is enforced in the query so the deck is never fetched for a user who doesn't own it
  const [deck] = await db
    .select()
    .from(decksTable)
    .where(eq(decksTable.id, deckId))

  if (!deck || deck.userId !== userId) {
    notFound()
  }

  const cards = await db
    .select()
    .from(cardsTable)
    .where(eq(cardsTable.deckId, deckId))

  return (
    <main className="flex flex-col items-center w-full max-w-7xl mx-auto px-4 py-8">
      {/* Back button */}
      <div className="w-full mb-6">
        <Link
          href="/dashboard"
          className="inline-flex items-center text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white transition-colors"
        >
          <svg className="me-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to dashboard
        </Link>
      </div>

      {/* Deck header */}
      <header className="w-full text-center mb-10">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white">
          {deck.title}
        </h1>
        {deck.description && (
          <p className="mt-3 text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
            {deck.description}
          </p>
        )}
      </header>

      {/* Cards section */}
      <section className="w-full">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-zinc-900 dark:text-white">Cards</h2>
          <span className="text-sm text-muted-foreground">
            {cards.length} {cards.length === 1 ? "card" : "cards"}
          </span>
        </div>

        {cards.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center rounded-xl border border-dashed border-zinc-300 dark:border-zinc-700">
            <svg className="h-12 w-12 text-zinc-400 dark:text-zinc-500 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
            <p className="text-base font-medium text-zinc-700 dark:text-zinc-300">No cards yet</p>
            <p className="mt-1 text-sm text-muted-foreground">Add your first card to start studying.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {cards.map((card) => (
              <Card key={card.id} className="rounded-xl border border-zinc-200 dark:border-zinc-700 overflow-hidden hover:shadow-md transition-shadow">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base font-semibold text-zinc-900 dark:text-white">{card.front}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{card.back}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>
    </main>
  )
}