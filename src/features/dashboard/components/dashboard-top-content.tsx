import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";

interface cardDataTypes {
  id?: number;
  title: string;
  url?: string;
  icon: string;
}

const items: cardDataTypes[] = [
  {
    id: 1,
    title: "প্রশ্নব্যাংক",
    url: "/question-bank",
    icon: "/archive.svg",
  },
  {
    id: 2,
    title: "পরীক্ষা",
    url: "/mock-test",
    icon: "/mock-icon-new.svg",
  },
  
  {
    id: 3,
    title: "প্রগতি",
    url: "/progress",
    icon: "/progress.svg",
  },
  {
    id: 4,
    title: "নোটস",
    url: "/notes",
    icon: "/admission.svg",
  }

];

export default function DashboardTopContent() {
  return (
    <Card className=" rounded-sm [--card-spacing:--spacing(4)] w-full h-fit shadow-sm">
      <CardContent>
        <div className="flex flex-row flex-wrap  items-center justify-around gap-3 w-full">
          {items.map((item) => (
            <Link href={item.url as string} key={item.id} className="w-auto p-2 rounded-md hover:bg-gray-100 transition-all duration-200">
              <div className="flex flex-col items-center justify-center gap-3">
                <Image src={item.icon} alt={item.title} width={35} height={35} />

                <span className="text-balance font-medium font-bangla">{item.title}</span>
              </div>
            </Link>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
