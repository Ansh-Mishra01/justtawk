'use client';

import Link from 'next/link';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { useRegion } from '@/hooks/useRegion';
import type { Region } from '@/lib/types';
import { Globe, ArrowRight } from 'lucide-react';
import { MessageCircle } from 'lucide-react';

export function Header() {
  const { region, setRegion } = useRegion();

  const handleLogout = () => {
    // In a real app, you'd also clear the auth state from Firebase
    localStorage.removeItem('justtawk-auth-status');
  };


  return (
    <header className="fixed top-0 z-10 w-full max-w-md border-b bg-background/80 backdrop-blur-sm">
      <div className="flex h-16 items-center justify-between px-4">
        <Select value={region} onValueChange={(value) => setRegion(value as Region)}>
          <SelectTrigger className="w-auto border-none bg-transparent shadow-none focus:ring-0">
            <Globe className="mr-2 h-5 w-5 text-primary" />
            <SelectValue placeholder="Select Region" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="IN">
              <span className="flex items-center">
                <span className="mr-2">🇮🇳</span> India
              </span>
            </SelectItem>
            <SelectItem value="AE">
              <span className="flex items-center">
                <span className="mr-2">🇦🇪</span> UAE
              </span>
            </SelectItem>
          </SelectContent>
        </Select>

        <div className="flex items-center gap-2">
            <MessageCircle className="h-8 w-8 text-primary" />
            <span className="font-headline text-2xl font-bold text-foreground">Justtawk</span>
        </div>

        <Link href="/login" passHref>
          <Button 
            size="sm" 
            className="font-bold bg-gradient-to-r from-primary to-accent text-white shadow-lg animate-pulse"
            onClick={handleLogout}
          >
            Login
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </div>
    </header>
  );
}
