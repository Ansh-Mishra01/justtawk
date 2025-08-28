import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { DashboardSidebar } from '@/components/dashboard/DashboardSidebar';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
        <DashboardSidebar />
        <SidebarInset>
            <DashboardHeader />
            <main className="flex-1 overflow-y-auto p-4 pt-4">
                {children}
            </main>
        </SidebarInset>
    </SidebarProvider>
  );
}
