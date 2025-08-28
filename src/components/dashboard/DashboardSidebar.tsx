'use client';

import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  Sidebar,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton
} from '@/components/ui/sidebar';
import {
  LayoutDashboard,
  HelpCircle,
  FileText,
  DollarSign,
  Ticket,
  ChevronLeft,
} from 'lucide-react';
import { Button } from '../ui/button';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/dashboard/tickets', label: 'Tickets', icon: Ticket },
  { href: '/dashboard/call-logs', label: 'Call Logs', icon: FileText },
  { href: '/dashboard/faqs', label: 'Solution FAQs', icon: HelpCircle },
  { href: '/dashboard/pricing', label: 'Pricing', icon: DollarSign },
];

export function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar side="left" collapsible="icon">
      <SidebarContent>
        <SidebarMenu>
          {navItems.map(({ href, label, icon: Icon }) => (
            <SidebarMenuItem key={href}>
                <Link href={href} passHref>
                    <SidebarMenuButton
                        asChild
                        isActive={pathname === href}
                        tooltip={label}
                    >
                        <a>
                            <Icon />
                            <span>{label}</span>
                        </a>
                    </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
       <div className="p-2 mt-auto">
         <Link href="/" passHref>
            <Button variant="outline" className="w-full justify-start gap-2 p-2">
                <ChevronLeft />
                <span className="group-data-[collapsible=icon]:hidden">Exit</span>
            </Button>
         </Link>
       </div>
    </Sidebar>
  );
}
