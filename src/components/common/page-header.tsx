import { Bell} from "lucide-react";
import { Button } from "../ui/button";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
import { AvatarDropdown } from "./user-button";
export function PageHeader({
  title,
  className,
}: {
  title: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-center justify-between border-b px-2 md:px-4  py-3 ",
        className,
      )}
    >
      <div className="flex flex-center items-center justify-center gap-1">
        <SidebarTrigger />
        <h1 className=" text-balance font-semibold tracking-tight font-bangla">{title}</h1>
      </div>
      <div className="flex flex-center gap-2 items-center">
        <Button variant="outline" >
          <span className="font-semibold text-amber-700">10</span>XP
        </Button>

        <Button variant="outline" size="default">
          <Bell />
        </Button>

        <AvatarDropdown />
      </div>
    </div>
  );
}
