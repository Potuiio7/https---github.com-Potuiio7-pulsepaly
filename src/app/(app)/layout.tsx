"use client";

import AppSidebar from "@/components/layout/app-sidebar";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";

export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  return (
    <SidebarProvider>
        <AppSidebar />
        <SidebarInset className="p-4 sm:p-6 lg:p-8 bg-background">
            {children}
        </SidebarInset>
    </SidebarProvider>
  );
}
