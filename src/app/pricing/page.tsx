import { PricingCard } from '@/components/pricing/PricingCard';
import { pricing } from '@/lib/data';

export default function PricingPage() {
  return (
    <div className="p-4">
      <header className="mb-8 text-center">
        <h1 className="font-headline text-3xl font-bold">Simple, Fair Pricing</h1>
        <p className="text-muted-foreground">
          Choose the plan that's right for you. No hidden fees.
        </p>
      </header>
      <div className="grid gap-8">
        {pricing.map((plan) => (
          <PricingCard key={plan.plan} plan={plan} />
        ))}
      </div>
    </div>
  );
}
