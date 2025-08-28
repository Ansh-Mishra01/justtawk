'use client';

import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Check } from 'lucide-react';
import { dashboardPricing } from '@/lib/data';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

export default function DashboardPricingPage() {
    const { toast } = useToast();

    const handleSubscribe = (planName: string) => {
        // Mock payment gateway interaction
        toast({
            title: 'Redirecting to Payment...',
            description: `You are subscribing to the ${planName} plan.`,
        });
    };

  return (
    <div className="space-y-6">
      <header className="text-left">
          <h1 className="text-2xl font-bold font-headline">Pricing Plans</h1>
          <p className="text-muted-foreground">Upgrade your plan to unlock more features.</p>
      </header>
       <div className="grid gap-8">
          {dashboardPricing.map((plan) => (
            <Card key={plan.plan} className={cn('flex flex-col', plan.popular && 'border-2 border-primary shadow-xl')}>
                 {plan.popular && (
                    <Badge className="absolute -top-3 right-4 bg-gradient-to-r from-primary to-accent text-white">
                    Most Popular
                    </Badge>
                )}
                <CardHeader>
                    <CardTitle className="font-headline text-xl">{plan.plan}</CardTitle>
                     <CardDescription>
                        <span className="text-3xl font-bold text-foreground">{plan.price}</span>
                        <span className="text-muted-foreground"> / month</span>
                    </CardDescription>
                </CardHeader>
                 <CardContent className="flex-1">
                    <ul className="space-y-3">
                    {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start">
                        <Check className="mr-2 mt-1 h-5 w-5 flex-shrink-0 text-green-500" />
                        <span className="text-muted-foreground">{feature}</span>
                        </li>
                    ))}
                    </ul>
                </CardContent>
                <CardFooter>
                     <Button
                        className="w-full font-bold"
                        size="lg"
                        onClick={() => handleSubscribe(plan.plan)}
                    >
                        {plan.cta}
                    </Button>
                </CardFooter>
            </Card>
          ))}
        </div>
    </div>
  );
}
