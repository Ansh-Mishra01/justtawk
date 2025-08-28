import { IndustriesGrid } from '@/components/industries-pricing/IndustriesGrid';
import { PricingCard } from '@/components/pricing/PricingCard';
import { industries, pricing } from '@/lib/data';

export default function IndustriesAndPricingPage() {
  return (
    <div className="p-4 space-y-12">
      <section>
        <header className="mb-8 text-center">
          <h1 className="font-headline text-3xl font-bold">Built for Your Industry</h1>
          <p className="text-muted-foreground">
            Customized solutions for every business type.
          </p>
        </header>
        <IndustriesGrid industries={industries} />
      </section>

      <section>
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
      </section>
    </div>
  );
}
