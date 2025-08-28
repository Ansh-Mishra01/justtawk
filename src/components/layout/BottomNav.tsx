'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Home,
  Lightbulb,
  ListChecks,
  Building2,
  Tag,
  Phone,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/', label: 'Home', icon: Home },
  { href: '/solutions', label: 'Solutions', icon: Lightbulb },
  { href: '/features', label: 'Features', icon: ListChecks },
  { href: '/industries', label: 'Industries', icon: Building2 },
  { href: '/pricing', label: 'Pricing', icon: Tag },
  { href: '/contact', label: 'Contact', icon: Phone },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 z-10 w-full max-w-md border-t bg-background/95 backdrop-blur-sm">
      <div className="grid h-20 grid-cols-3">
        {navItems.map(({ href, label, icon: Icon }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex flex-col items-center justify-center gap-1 text-xs font-medium transition-colors',
                isActive
                  ? 'text-primary'
                  : 'text-muted-foreground hover:text-primary'
              )}
            >
              <Icon className="h-5 w-5" />
              <span>{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
