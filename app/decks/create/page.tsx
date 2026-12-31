import { Suspense } from "react"
import { Spinner } from "@/components/ui/spinner"
import { verifySession } from "@/lib/dal"
import { CreateDeckForm } from "./components/createDeckForm"
import Link from "next/link"

async function CreateDeckContent() {
  await verifySession()

  return <CreateDeckForm />
}

export default function CreateDeckPage() {
  return (
    <div className="flex w-full flex-1 flex-col items-center justify-center p-4 text-center">
      <Link
        href="/dashboard"
        className="mb-6 inline-flex items-center justify-center rounded-lg border border-zinc-300 px-4 py-2 text-sm font-medium text-zinc-700 bg-zinc-100 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-800"
      >
        <svg className="me-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Back to dashboard
      </Link>
      <Suspense fallback={<Spinner className="h-8 w-8" />}>
        <CreateDeckContent />
      </Suspense>
    </div>
  )
}
