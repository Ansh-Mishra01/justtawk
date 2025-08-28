import type { PricingPlan } from '@/lib/types';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

interface PricingCardProps {
  plan: PricingPlan;
}

export function PricingCard({ plan }: PricingCardProps) {
  const isCustom = plan.price === 'Custom';
  const isPopular = plan.popular;

  return (
    <Card className={cn('flex flex-col', isPopular && 'border-2 border-primary shadow-xl')}>
      {isPopular && (
        <Badge className="absolute -top-3 right-4 bg-gradient-to-r from-primary to-accent text-white">
          Most Popular
        </Badge>
      )}
      <CardHeader>
        <CardTitle className="font-headline text-xl">{plan.plan}</CardTitle>
        <CardDescription>
          <span className="text-3xl font-bold text-foreground">{plan.price}</span>
          {!isCustom && (
            <span className="text-muted-foreground"> per agent</span>
          )}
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
          className={cn(
            'w-full font-bold',
            isPopular && 'bg-gradient-to-r from-primary to-accent text-white'
          )}
          size="lg"
          variant={isPopular ? 'default' : 'outline'}
        >
          {plan.cta}
        </Button>
      </CardFooter>
    </Card>
  );
}
