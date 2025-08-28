import { ContentCard } from '@/components/shared/ContentCard';
import { industries } from '@/lib/data';

export default function IndustriesPage() {
  return (
    <div className="p-4">
      <header className="mb-8 text-center">
        <h1 className="font-headline text-3xl font-bold">Built for Your Industry</h1>
        <p className="text-muted-foreground">
          Customized solutions for every business type.
        </p>
      </header>
      <div className="grid gap-6">
        {industries.map((industry) => (
          <ContentCard
            key={industry.title}
            icon={industry.icon}
            title={industry.title}
            description={industry.usecase}
          />
        ))}
      </div>
    </div>
  );
}
