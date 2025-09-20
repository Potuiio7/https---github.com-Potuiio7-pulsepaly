
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import { Logo } from "@/components/logo";
import {
  LayoutDashboard,
  LineChart,
  User,
  BotMessageSquare,
  FileVideo,
  Bed,
} from "lucide-react";
import { useEffect, useState } from "react";

const navItems = [
  { href: "/profile", icon: User, label: "Profile" },
  { href: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
  { href: "/analysis", icon: FileVideo, label: "Analysis" },
  { href: "/training", icon: BotMessageSquare, label: "Training Plan" },
  { href: "/reports", icon: LineChart, label: "Reports" },
  { href: "/sleep", icon: Bed, label: "Sleep" },
];

export default function AppSidebar() {
  const pathname = usePathname();
  const [activePath, setActivePath] = useState(pathname);

  useEffect(() => {
    setActivePath(pathname);
  }, [pathname]);

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <Logo className="w-8 h-8 text-primary" />
          <span className="font-bold text-xl tracking-tight group-data-[collapsible=icon]:hidden">
            PulsePlay
          </span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.label}>
              <SidebarMenuButton
                asChild
                isActive={activePath.startsWith(item.href)}
                tooltip={item.label}
              >
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
    </Sidebar>
  );
}
