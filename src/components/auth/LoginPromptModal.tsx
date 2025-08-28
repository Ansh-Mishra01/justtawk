'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { KeyRound } from 'lucide-react';

interface LoginPromptModalProps {
  onLogin: () => void;
}

export function LoginPromptModal({ onLogin }: LoginPromptModalProps) {
  const router = useRouter();

  // In a real app, clicking the button would likely navigate to the login page
  // and upon successful login, the `onLogin` callback would be triggered
  // to update the auth state in the parent layout.
  // For this prototype, we'll simulate this by navigating to /login.
  const handleLoginClick = () => {
    router.push('/login');
    // To simulate a successful login for this prototype, you might need a way
    // to trigger `onLogin` after the login flow.
    // For now, we are just navigating.
  };

  return (
    <Dialog open={true} onOpenChange={() => {}}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader className="text-center items-center">
          <div className="mb-4 rounded-full bg-primary/10 p-4 w-fit">
            <KeyRound className="h-10 w-10 text-primary" />
          </div>
          <DialogTitle className="font-headline text-2xl">Login Required</DialogTitle>
          <DialogDescription className="text-base text-muted-foreground">
            You need to be logged in to unlock your dashboard and other features.
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          <Button
            onClick={handleLoginClick}
            size="lg"
            className="w-full font-bold bg-gradient-to-r from-primary to-accent text-white shadow-lg"
          >
            Login to Continue
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
