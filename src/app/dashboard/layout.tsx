import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { DashboardBottomNav } from '@/components/dashboard/DashboardBottomNav';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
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
