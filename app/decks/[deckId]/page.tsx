import { Suspense } from "react"
import { Spinner } from "@/components/ui/spinner"
import { DeckNotFound } from "./components/deckNotFound"
import { DeckContent } from "./components/deckContent"

export const instant = false

export default async function DeckPage({
  params,
}: {
  params: Promise<{ deckId: string }>
}) {
  const { deckId } = await params
  const id = Number(deckId)

  return (
    <div className="min-h-screen bg-zinc-50 font-sans dark:bg-black p-4 sm:p-6">
      <Suspense fallback={<Spinner className="h-8 w-8 mx-auto mt-20" />}>
        {Number.isNaN(id) ? <DeckNotFound /> : <DeckContent deckId={id} />}
      </Suspense>
    </div>
  )
}