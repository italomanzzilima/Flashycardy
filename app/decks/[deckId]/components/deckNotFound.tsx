import Link from "next/link"

export function DeckNotFound() {
  return (
    <main className="flex flex-col items-center justify-center text-center min-h-[60vh] w-full max-w-7xl mx-auto">
      <svg className="h-16 w-16 text-zinc-400 dark:text-zinc-500 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
      <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">
        Deck not found
      </h1>
      <p className="mt-2 text-muted-foreground">The deck you&apos;re looking for doesn&apos;t exist or you don&apos;t have access.</p>
      <Link
        href="/dashboard"
        className="mt-6 inline-flex items-center justify-center rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200 transition-colors"
      >
        Back to dashboard
      </Link>
    </main>
  )
}