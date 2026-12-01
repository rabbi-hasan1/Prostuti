"use client";
import Image from "next/image";
import type { StaticImageData } from "next/image";
import { usePathname } from "next/navigation";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import Link from "next/link";
import { AvatarDropdown } from "@/components/common/user-button";

interface MenuItem {
  title: string;
  url?: string;
  icon: string;
  onClick?: () => void;
}

interface NavSectionProps {
  label?: string;
  items: MenuItem[];
  pathname: string;
}

function NavSection({ label, items, pathname }: NavSectionProps) {
  const { setOpenMobile } = useSidebar();
  return (
    <SidebarGroup className="peer-data-[active=true]/menu-button:opacity-100 ">
      {label && (
        <SidebarGroupLabel className="text-[13px] uppercase text-muted-foreground">
          {label}
        </SidebarGroupLabel>
      )}

      <SidebarGroupContent>
        <SidebarMenu>
          {items.map((item) => {
            const href = item.url?.startsWith("/") ? item.url : `/${item.url}`;

            const isActive =
              item.url === "/"
                ? pathname === "/"
                : pathname === item.url || pathname.startsWith(`${item.url}/`);

            return (
              <SidebarMenuItem key={item.title}>
                <SidebarMenuButton
                  render={<Link href={href} />}
                  isActive={isActive}
                  tooltip={item.title}
                  onClick={() => setOpenMobile(false)}
                  className="
  h-9 px-3 py-2 my-0.5
  text-[14px] tracking-tight font-bangla
  border border-transparent
  transition-colors duration-200

  data-active:bg-sidebar-accent
  data-active:border-border
  data-active:text-sidebar-accent-foreground
  data-active:font-semibold

  hover:bg-sidebar-accent
  hover:text-sidebar-accent-foreground

  group-data-[collapsible=icon]:size-8!
  group-data-[collapsible=icon]:p-0!
  group-data-[collapsible=icon]:justify-center!
  group-data-[collapsible=icon]:[&>span]:hidden
"
                >
                  <Image
                    src={item.icon as string | StaticImageData}
                    alt={item.title}
                    width={22}
                    height={22}
                    className="size-5.5 shrink-0 object-contain"
                  />
                  <span>{item.title}</span>
                </SidebarMenuButton>
              </SidebarMenuItem>
            );
          })}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );
}

export default function DashboardSidebar() {
  const pathname = usePathname();

  const mainMenueItems: MenuItem[] = [
    {
      title: "ড্যাশবোর্ড",
      url: "/",
      icon: "/home.svg",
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

    {
      title: "নোটস",
      url: "/notes",
      icon: "/admission.svg",
    },
    {
      title: "হিস্ট্রি",
      url: "/saved",
      icon: "/history.svg",
    },
    {
      title: "প্রোগ্রেস",
      url: "/progress",
      icon: "/progress.svg",
    },
  ];

  const otherMenuItems: MenuItem[] = [
    {
      title: "Settings",
      icon: "/settings.svg",
      url: "/users/settings",
      onClick: () => {},
    },
    {
      title: "Help and support",
      url: "mailto:rabbi.builds@gmail.com",
      icon: "/admission.svg",
    },
  ];

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="flex flex-col gap-2 pt-4 group-data-[collapsible=icon]:mb-3 group-data-[collapsible=icon]:items-center group-data-[collapsible=icon]:justify-center">
        <div className="flex pl-1 items-center gap-2 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:pl-0">
          <Image
            src="/logo.webp"
            alt="logo"
            width={25}
            height={25}
            className="rounded-sm"
          ></Image>
          <span className="group-data-[collapsible=icon]:hidden font-semibold text-lg tracking-tighter text-foreground">
            Prostuti
          </span>
          <SidebarTrigger className="ml-auto lg:hidden" />
        </div>
      </SidebarHeader>
      <SidebarContent>
        <NavSection items={mainMenueItems} pathname={pathname} />
        <NavSection label="Others" items={otherMenuItems} pathname={pathname} />
      </SidebarContent>
      <div className="border-b border-dashed border-border"></div>
      <SidebarFooter className="gap-3 py-3 ">
        <SidebarMenu>
          <SidebarMenuItem>
            <AvatarDropdown />
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
      <SidebarRail />
    </Sidebar>
  );
}
