import { Card, CardContent } from "@/components/ui/card";
import { Store, type LucideIcon,Bot, FlaskConical, Bookmark } from "lucide-react";

interface cardDataTypes {
  title: string;
  icon: LucideIcon;
}

const items: cardDataTypes[] = [
  {
    title: "Question Bank",
    icon: Store,
  },
  {
    title: "Exam",
    icon: FlaskConical,
  },
  {
    title: "Saved",
    icon: Bookmark,
  },
  {
    title: "Ai",
    icon: Bot
  }
];

export default function DashboardTopContent() {
  return (
    <Card className=" rounded-sm [--card-spacing:--spacing(5)] w-full h-fit">
      <CardContent>
        <div className="flex flex-row items-center justify-around" >
          {items.map((item) => (
            <div key={item.title} className="flex flex-col items-center gap-3">
              <item.icon />
              <span>{item.title}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}


