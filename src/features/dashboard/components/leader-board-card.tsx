import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { ChevronRight, Trophy } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type Entry = {
  id: string;
  name: string;
  score: number;
};

// Replace with real data (props, fetch, server component, etc.)
const entries: Entry[] = [
  { id: "1", name: "Amelia Hart", score: 12480 },
  { id: "2", name: "Noah Rahman", score: 11920 },
  { id: "3", name: "Sofia Alvarez", score: 10735 },
  { id: "4", name: "Liam Chen", score: 9860 },
  { id: "5", name: "Maya Okafor", score: 9410 },
  { id: "6", name: "Ethan Patel", score: 8925 },
];

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");
}

export default function LeaderboardCard({
  items = entries,
}: {
  items?: Entry[];
}) {
  return (
    <Card className="flex h-96 w-full flex-col gap-0 overflow-hidden rounded-sm py-0! shadow-sm">
      <CardHeader className="border-b bg-muted/40 px-5 py-4">
        <Link
          href="/leaderboard"
          className="group flex items-center justify-between rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <div className="flex items-center gap-2.5">
            <Trophy className="h-4 w-4 text-amber-500 fill-amber-500" />
            <h2 className="text-sm font-semibold tracking-tight">
              Leaderboard
            </h2>
          </div>
          <span className="flex items-center text-xs text-muted-foreground transition-colors group-hover:text-foreground">
            View all
            <ChevronRight className="ml-0.5 h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </span>
        </Link>
      </CardHeader>

      <CardContent className="flex-1 overflow-y-auto no-scrollbar p-0">
        {items.length === 0 ? (
          <p className="px-5 py-10 text-center text-sm text-muted-foreground">
            No scores yet. Rankings appear once players submit a score.
          </p>
        ) : (
          <ol className="divide-y">
            {items.map((entry, index) => {
              const rank = index + 1;
              return (
                <Link href={`/players/${entry.id}`} key={entry.id}>
                  <li className="flex items-center gap-2 px-5 py-3 border-b  transition-colors hover:bg-muted/40">
                    <span
                      className={cn(
                        "w-5 text-sm tabular-nums text-muted-foreground",
                        rank === 1 && "font-semibold text-foreground",
                      )}
                    >
                      {rank}
                    </span>

                    <span
                      aria-hidden
                      className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-medium",
                        rank === 1 && "bg-primary text-primary-foreground",
                      )}
                    >
                      {initials(entry.name)}
                    </span>

                    <span className="min-w-0 flex-1 truncate text-sm font-medium">
                      {entry.name}
                    </span>

                    <span className="text-sm font-semibold tabular-nums">
                      {entry.score.toLocaleString()}
                    </span>
                  </li>
                </Link>
              );
            })}
          </ol>
        )}
      </CardContent>
    </Card>
  );
}
