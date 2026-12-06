import { Card } from "@/components/ui/card";

import Link from "next/link";

interface examCardProps {
  id?: number;
  subName: string;
  exameDate: string;
}

const examCards: examCardProps[] = [
  { id: 1, subName: "পদার্থবিজ্ঞান", exameDate: "৬ ডিসেম্বর ২০২৬" },
  { id: 2, subName: "কেমিস্ট্রি", exameDate: "৫ ডিসেম্বর ২০২৬" },
  { id: 3, subName: "বায়োলজি", exameDate: "৪ ডিসেম্বর ২০২৬" },
];

function ExamCard({ subName, exameDate }: examCardProps) {
  return (
    <Card className=" w-full rounded-sm bg-card [--card-spacing:--spacing(2)] p-4 ">
      <div className="flex items-start justify-between gap-2">
        <h1 className="line-clamp-1 text-base font-medium leading-6 text-foreground font-bangla">
          {subName}
        </h1>
        <p className="shrink-0 text-xs font-medium text-muted-foreground font-bangla">
          {exameDate}
        </p>
      </div>
    </Card>
  );
}

export default function RecentExamCard() {
  return (
    <Card className="h-full rounded-sm bg-card shadow-sm [--card-spacing:--spacing(3)]">
      <div className="flex items-center justify-center border-b border-dashed pb-2">
        <h2 className="text-sm font-semibold font-bangla tracking-tight text-foreground">
          সাম্প্রতিক পরীক্ষাসমূহ
        </h2>
      </div>
      <div className="min-h-48 w-full min-w-0 text-center flex flex-col items-center px-2 space-y-3 font-bangla text-muted-foreground">
        {examCards.map((card) => (
          <ExamCard
            key={card.id}
            subName={card.subName}
            exameDate={card.exameDate}
          />
        ))}
      </div>{" "}
      <Link
        href="/exams"
        className="mt-2 block text-center text-xs font-medium text-primary hover:underline"
      >
        সবগুলো দেখুন
      </Link>
    </Card>
  );
}
