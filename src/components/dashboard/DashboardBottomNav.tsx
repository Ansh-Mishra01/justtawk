'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, HelpCircle, FileText, DollarSign, Ticket } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/dashboard/tickets', label: 'Tickets', icon: Ticket },
  { href: '/dashboard/call-logs', label: 'Call Logs', icon: FileText },
  { href: '/dashboard/faqs', label: 'FAQs', icon: HelpCircle },
  { href: '/dashboard/pricing', label: 'Pricing', icon: DollarSign },
];

export function DashboardBottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 z-10 w-full max-w-md border-t bg-background/95 backdrop-blur-sm">
      <div className="grid h-20 grid-cols-5">
        {navItems.map(({ href, label, icon: Icon }) => {
          // Special case for root dashboard page
          const isActive = (pathname === href) || (pathname.startsWith(href) && href !== '/dashboard') || (pathname === '/dashboard' && href === '/dashboard');
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex flex-col items-center justify-center gap-1 text-center text-xs font-medium transition-colors',
                isActive
                  ? 'text-primary'
                  : 'text-muted-foreground hover:text-primary'
              )}
            >
              <Icon className="h-5 w-5" />
              <span className="text-[10px]">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
