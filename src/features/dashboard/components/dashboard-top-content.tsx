import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";

interface cardDataTypes {
  title: string;
  url?: string;
  icon: string;
}

const items: cardDataTypes[] = [
  {
    title: "ড্যাশবোর্ড",
    url: "/",
    icon: "home.svg",
  },
  {
    title: "প্রশ্নব্যাংক",
    url: "/question-bank",
    icon: "/archive.svg",
  },
  {
    title: "পরীক্ষা",
    url: "/mock-test",
    icon: "/mock-icon-new.svg",
  },
  {
    title: "লিডারবোর্ড",
    url: "/leaderboard",
    icon: "/leaderboard.svg",
  },
];

export default function DashboardTopContent() {
  return (
    <Card className=" rounded-sm [--card-spacing:--spacing(5)] w-full h-fit">
      <CardContent>
        <div className="flex flex-row items-center justify-around">
          {items.map((item) => (
            <div key={item.title} className="flex flex-col items-center gap-3">
              <Image src={item.icon} alt={item.title} width={30} height={30} />

              <span className="text-xs font-medium font-bangla">{item.title}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
