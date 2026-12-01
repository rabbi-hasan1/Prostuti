"use client";

import { useState } from "react";
import { Flame, Trophy } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface DayItem {
  label: string;
  completed: boolean;
  isToday?: boolean;
}

interface DailyStreakCardProps {
  initialStreak?: number;
  bestStreak?: number;
  days?: DayItem[];
}

const DEFAULT_DAYS: DayItem[] = [
  { label: "SAT", completed: false },
  { label: "SUN", completed: false },
  { label: "MON", completed: true },
  { label: "TUE", completed: true },
  { label: "WED", completed: true, isToday: true },
  { label: "THU", completed: false },
  { label: "FRI", completed: false },
];

export function DailyStreakCard({
  initialStreak = 1,
  days = DEFAULT_DAYS,
}: DailyStreakCardProps) {
  const [streak, setStreak] = useState(initialStreak);
  const [weekDays, setWeekDays] = useState<DayItem[]>(days);

  return (
    <Card className="rounded-sm [--card-spacing:--spacing(3)] w-full shadow-sm md:max-w-sm font-sans bg-accent/30">
      <CardHeader>
        <div className="flex flex-auto  justify-between gap-2">
          <div className="flex items-center gap-1">
            <Flame className="h-12 w-12 text-amber-600" fill="currentColor" />
            <div>
              <CardTitle className="  font-medium text-xl">
                Current Streak
              </CardTitle>
              <CardDescription className="text-2xl font-semibold text-amber-600">
                {streak}{" "}
                <span className="text-sm font-normal text-foreground">
                  days
                </span>
              </CardDescription>
            </div>
          </div>
          <div className="flex gap-1 items-center text-sm font-medium text-foreground">
             <Trophy className="h-4 w-4 text-amber-500" fill="currentColor" />
            <h1>Rank: #1</h1>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-7 gap-1.5 text-center">
          {weekDays.map((day, idx) => (
            <div key={idx} className="flex flex-col items-center gap-1.5">
              <div
                className={cn(
                  "flex h-6 w-6 items-center justify-center text-xs font-semibold transition-colors",
                  day.completed
                    ? "text-amber-600"
                    : day.isToday
                      ? "rounded-full border-2 border-dashed border-amber-600/60 text-amber-600 dark:text-amber-400"
                      : "text-muted-foreground",
                )}
              >
                {day.completed ? (
                  <Flame className="h-6 w-6 fill-amber-600 stroke-amber-600" />
                ) : (
                  <Flame className="h-6 w-6 fill-amber-300 stroke-amber-400" />
                )}
              </div>
              <span className="text-xs font-medium text-muted-foreground">
                {day.label}
              </span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
