import React from "react";
import { Sidebar, MobileHeader } from "@/components/sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative min-h-screen flex">
      <Sidebar />
      <MobileHeader />
      <main className="flex-1 lg:ml-72 p-4 sm:p-6 lg:p-10">
        {children}
      </main>
    </div>
  );
}