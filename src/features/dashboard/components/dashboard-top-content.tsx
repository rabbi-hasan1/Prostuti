import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";

interface cardDataTypes {
  title: string;
  url?: string;
  icon: string;
}

const items: cardDataTypes[] = [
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
  {
    title: "নোটস",
    url: "/notes",
    icon: "/admission.svg",
  },
];

export default function DashboardTopContent() {
  return (
    <Card className=" rounded-sm [--card-spacing:--spacing(4)] w-full h-fit shadow-sm">
      <CardContent>
        <div className="flex flex-row items-center justify-around gap-3 w-full">
          {items.map((item) => (
            <Link href={item.url as string} key={item.title}>
              <div className="flex flex-col items-center justify-center gap-3">
                <Image src={item.icon} alt={item.title} width={30} height={30} />

                <span className="text-balance font-medium font-bangla">{item.title}</span>
              </div>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
