// app/dashboard/login/page.tsx
import { Suspense } from 'react';
import { Login } from "@/components/auth/Login";

export default function DashboardLoginPage() {
  return (
    <main>
      <Suspense fallback={<div className="flex items-center justify-center min-h-screen">Loading...</div>}>
        <Login />
      </Suspense>
    </main>
  );
}
