'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { DashboardBottomNav } from '@/components/dashboard/DashboardBottomNav';
import { LoginPromptModal } from '@/components/auth/LoginPromptModal';
import { Skeleton } from '@/components/ui/skeleton';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Simulate checking auth state from localStorage for persistence
    const loggedIn = localStorage.getItem('justtawk-auth-status') === 'true';
    setIsAuthenticated(loggedIn);
    setIsLoading(false);
  }, []);

  const handleLogin = () => {
    localStorage.setItem('justtawk-auth-status', 'true');
    setIsAuthenticated(true);
    router.push('/dashboard');
  };
  
  const handleLogout = () => {
    localStorage.removeItem('justtawk-auth-status');
    setIsAuthenticated(false);
    router.push('/');
  }

  if (isLoading) {
    return (
        <div className="p-4 space-y-4">
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-48 w-full" />
            <Skeleton className="h-32 w-full" />
        </div>
    )
  }

  if (!isAuthenticated) {
    return <LoginPromptModal onLogin={handleLogin} />;
  }

  return (
    <div className="relative mx-auto flex h-screen w-full max-w-md flex-col bg-background shadow-2xl">
      <DashboardHeader onLogout={handleLogout} />
      <main className="flex-1 overflow-y-auto pb-24 pt-16">
          {children}
      </main>
      <DashboardBottomNav />
    </div>
  );
}
