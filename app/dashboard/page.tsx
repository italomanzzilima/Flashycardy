import { Suspense } from 'react'
import { Spinner } from '@/components/ui/spinner'
import { verifySession } from '@/lib/dal'
import {DecksSkeleton} from './components/decksSkeleton'
import {DecksGrid} from './components/decksGrid'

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
