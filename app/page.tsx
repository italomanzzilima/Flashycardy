import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-center py-32 px-4 sm:px-8 bg-white dark:bg-black">
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold text-center leading-tight tracking-tight">
          <span className="text-white">Welcome to</span>{" "}
          <span className="text-blue-400">Flashy Cardy</span>
        </h1>
        <p className="mt-6 max-w-md text-center text-lg text-zinc-600 dark:text-zinc-400">
          Master any subject with our interactive flashcard learning system.
          Create, study and track your progress all in one place.
        </p>
        <div className="mt-8 w-full max-w-md">
          <Card className="bg-gray-800 text-white text-center rounded-xl border-0">
            <CardHeader>
              <CardTitle className="text-xl font-semibold mb-3">
                Get started today.
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-zinc-300 mb-4">
                Sign up or sign in to start creating your personalized flashcard
                decks.
              </p>
              <div className="pt-4 border-t border-gray-700">
                <span className="text-xs text-zinc-400">
                  Click the button in the header above to get started!{" "}
                </span>
                <span className="text-xl text-blue-400">👆</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
