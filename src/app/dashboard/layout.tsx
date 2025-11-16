'use client';

import React from "react";
import { usePathname } from "next/navigation";
import { Sidebar, MobileHeader } from "@/components/sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  
  // Hide sidebar and header on login page
  const isLoginPage = pathname === '/dashboard/login';
  
  if (isLoginPage) {
    return <>{children}</>;
  }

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