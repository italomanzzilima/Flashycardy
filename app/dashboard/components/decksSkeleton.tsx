import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";

export function DecksSkeleton() {
  return (
    <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full px-4">
      {[1, 2, 3].map((i) => (
        <Card key={i} className="bg-zinc-200 dark:bg-zinc-800 rounded-xl overflow-hidden animate-pulse">
          <CardHeader className="bg-zinc-300 dark:bg-zinc-700">
            <CardTitle className="text-lg font-semibold mb-3" />
          </CardHeader>
          <CardContent className="flex-1">
            <p className="text-sm text-zinc-400 dark:text-zinc-500 mb-4" />
          </CardContent>
          <CardFooter className="bg-zinc-300 dark:bg-zinc-700">
            <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400" />
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}