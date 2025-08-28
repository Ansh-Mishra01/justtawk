'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2, ArrowRight } from 'lucide-react';

export default function RegistrationSuccessPage() {
  const router = useRouter();

  const handleGoToDashboard = () => {
    // Persist the authentication state
    localStorage.setItem('justtawk-auth-status', 'true');
    router.push('/dashboard');
  };

  return (
    <div className="p-4 flex flex-col items-center justify-center min-h-full bg-gradient-to-b from-primary/10 to-background">
      <Card className="w-full max-w-sm text-center">
        <CardHeader>
          <div className="mx-auto bg-green-100 rounded-full p-4 w-fit">
              <CheckCircle2 className="h-12 w-12 text-green-500" />
          </div>
          <CardTitle className="font-headline text-2xl mt-4">Congratulations!</CardTitle>
          <CardDescription>Your Call Centre is Ready.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="bg-muted p-4 rounded-lg">
            <p className="text-sm text-muted-foreground">Your Assigned Number:</p>
            <p className="text-2xl font-bold font-mono tracking-widest text-primary">+91 9988776655</p>
          </div>
          <Button
            size="lg"
            className="w-full font-bold bg-gradient-to-r from-primary to-accent text-white shadow-lg"
            onClick={handleGoToDashboard}
          >
            Go to Dashboard
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
