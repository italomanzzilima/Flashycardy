
import { auth } from '@clerk/nextjs/server'
import { Suspense } from 'react'
import {DecksSkeleton} from './components/decksSkeleton'
import {DecksGrid} from './components/decksGrid'

async function AuthGuard() {
  await auth.protect()
  const { userId } = await auth()
  return userId
}

export default async function DashboardPage() {
  const userId = await AuthGuard()

  return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 font-sans dark:bg-black p-4">
        <main className="flex flex-col items-center justify-center text-center w-full max-w-7xl">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Dashboard
          </h1>
          <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">
            Your personal flashcard dashboard
          </p>
          <Suspense fallback={<DecksSkeleton />}>
            <DecksGrid userId={userId} />
          </Suspense>
        </main>
      </div>
  );
}
