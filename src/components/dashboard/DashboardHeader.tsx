'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { LogOut, User, MoreVertical, MessageCircle } from 'lucide-react';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
  

export function DashboardHeader() {
  return (
    <header className="fixed top-0 z-10 flex h-16 w-full max-w-md items-center justify-between border-b bg-background px-4">
        <div className="flex items-center gap-2">
           <MessageCircle className="h-8 w-8 text-primary" />
           <span className="font-headline text-2xl font-bold text-foreground">Justtawk</span>
        </div>
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon">
                    <MoreVertical className="h-5 w-5" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuLabel>My Account</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                    <User className="mr-2 h-4 w-4" />
                    <span>Profile</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <Link href="/" passHref>
                    <DropdownMenuItem>
                        <LogOut className="mr-2 h-4 w-4" />
                        <span>Log out</span>
                    </DropdownMenuItem>
                </Link>
            </DropdownMenuContent>
        </DropdownMenu>
    </header>
  );
}
