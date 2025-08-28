'use client';

import { useState } from 'react';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { DashboardBottomNav } from '@/components/dashboard/DashboardBottomNav';
import { LoginPromptModal } from '@/components/auth/LoginPromptModal';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // In a real app, this would be determined by auth state (e.g. from Firebase Auth)
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  if (!isAuthenticated) {
    return <LoginPromptModal onLogin={() => setIsAuthenticated(true)} />;
  }

  return (
    <div className="relative mx-auto flex h-screen w-full max-w-md flex-col bg-background shadow-2xl">
      <DashboardHeader />
      <main className="flex-1 overflow-y-auto pb-24 pt-16">
          {children}
      </main>
      <DashboardBottomNav />
    </div>
  );
}
