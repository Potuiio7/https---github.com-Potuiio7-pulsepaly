
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Logo } from "@/components/logo";
import {
  LayoutDashboard,
  LineChart,
  User,
  BotMessageSquare,
  FileVideo,
  Bed,
  LogOut,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useAuth, signOut } from "@/lib/firebase/auth";
import type { User as FirebaseUser } from 'firebase/auth';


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
  const auth = useAuth();
  const router = useRouter();
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      setUser(user);
      if (!user && pathname !== '/login') {
        router.push('/login');
      }
    });
    return () => unsubscribe();
  }, [auth, pathname, router]);

  const handleSignOut = async () => {
    await signOut();
    router.push('/login');
  };

  if (!isClient || pathname === '/login') {
      return null;
  }

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <Logo className="w-8 h-8 text-primary" />
          <span className="font-bold text-xl tracking-tight group-data-[collapsible=icon]:hidden">
            PulseGuard
          </span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.label}>
              <SidebarMenuButton
                asChild
                isActive={pathname.startsWith(item.href)}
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
      <SidebarFooter>
        {user && (
           <SidebarMenu>
            <SidebarMenuItem>
                <SidebarMenuButton onClick={handleSignOut} tooltip="Sign Out">
                    <LogOut />
                    <span>Sign Out</span>
                </SidebarMenuButton>
            </SidebarMenuItem>
           </SidebarMenu>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
