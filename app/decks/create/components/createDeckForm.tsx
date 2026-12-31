"use client"

import { useState } from "react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { createDeckAction} from "@/app/decks/actions"

export function CreateDeckForm() {
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (formData: FormData) => {
    setError(null)
    setSubmitting(true)

    try {
      await createDeckAction(formData)
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to create deck. Please try again.")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Card className="w-full max-w-xl p-6">
      <CardHeader>
        <CardTitle className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">
          Create New Deck
        </CardTitle>
      </CardHeader>

      {error && (
        <CardContent className="mb-4">
          <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
        </CardContent>
      )}

      <CardContent>
        <form action={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
              Title
            </label>
            <input
              name="title"
              type="text"
              placeholder="Deck title"
              className="w-full rounded-lg border border-zinc-300 dark:border-zinc-600 bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 px-3 py-2 focus:ring-2 focus:ring-primary-600 focus:outline-none transition-colors"
              required
              disabled={submitting}
              autoComplete="off"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">
              Description (optional)
            </label>
            <textarea
              name="description"
              placeholder="Describe your deck (optional)"
              className="w-full rounded-lg border border-zinc-300 dark:border-zinc-600 bg-zinc-50 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 px-3 py-2 focus:ring-2 focus:ring-primary-600 focus:outline-none resize-none transition-colors"
              disabled={submitting}
              autoComplete="off"
              rows={3}
            ></textarea>
          </div>

          <Button type="submit" disabled={submitting} className="w-full">
            {submitting ? (
              <Skeleton className="h-6 w-full" />
            ) : (
              "Create Deck"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}