"use server"

import { db } from "@/drizzle"
import { decksTable } from "@/src/db/schema"
import { verifySession } from "@/lib/dal"
import { z } from "zod"
import { redirect } from "next/navigation"

const deckSchema = z.object({
  title: z.string().min(1, "Title is required").max(255),
  description: z.string().optional(),
})

export async function createDeckAction(formData: FormData) {
  const { userId } = await verifySession()

  const data = Object.fromEntries(formData.entries())
  const validated = deckSchema.parse(data)

  await db.insert(decksTable).values({
    title: validated.title,
    description: validated.description || undefined,
    userId,
    createdAt: Math.floor(Date.now() / 1000),
    updatedAt: Math.floor(Date.now() / 1000),
  })

  redirect("/dashboard")
}