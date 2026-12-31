import { Suspense } from "react"
import { Spinner } from "@/components/ui/spinner"
import { verifySession } from "@/lib/dal"
import { CreateDeckForm } from "./components/createDeckForm"

async function CreateDeckContent() {
  await verifySession()

  return <CreateDeckForm />
}

export default function CreateDeckPage() {
  return (
    <div className="flex w-full flex-1 flex-col items-center justify-center p-4 text-center">
      <Suspense fallback={<Spinner className="h-8 w-8" />}>
        <CreateDeckContent />
      </Suspense>
    </div>
  )
}
