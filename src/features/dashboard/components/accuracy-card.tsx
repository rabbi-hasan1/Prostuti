import { Card } from "@/components/ui/card";
import { AccuracyChart } from "./accuracy-chart";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
function AccuracyCard() {
  return (
    <Card className="h-full rounded-sm bg-card shadow-sm [--card-spacing:--spacing(3)]">
      <div className="flex items-center justify-between px-3 md:px-4 border-b border-dashed pb-2">
        <h2 className="text-sm font-semibold tracking-tight text-foreground">
          Accuracy
        </h2>
        <Link href="/dashboard/accuracy" className="text-xs text-muted-foreground">
          <ArrowRight size={16} />
        </Link>
      </div>
      <div className="min-h-32 w-full min-w-0">
        <AccuracyChart right={60} wrong={31} skipped={10} />
      </div>
     
    </Card>
  );
}

export default AccuracyCard;
