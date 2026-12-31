import { Suspense } from 'react'
import { Spinner } from '@/components/ui/spinner'
import { verifySession } from '@/lib/dal'
import {DecksSkeleton} from './components/decksSkeleton'
import {DecksGrid} from './components/decksGrid'
import Link from 'next/link'

async function DashboardContent() {
  await verifySession()

  return (
    <main className="flex flex-col items-center justify-center text-center w-full max-w-7xl">
      <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-zinc-900 dark:text-white">
        Dashboard
      </h1>
      <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
        Your personal flashcard dashboard
      </p>

      <div className="mt-6 flex flex-col sm:flex-row gap-2">
        <Link href="/decks/create" className="inline-flex items-center justify-center rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-800">
          <svg className="me-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4"/></svg>
          Create New Deck
        </Link>
      </div>
      <Suspense fallback={<DecksSkeleton />}>
        <DecksGrid />
      </Suspense>
    </main>
  )
}

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 font-sans dark:bg-black p-4">
      <Suspense fallback={<Spinner className="h-8 w-8" />}>
        <DashboardContent />
      </Suspense>
    </div>
  )
}
