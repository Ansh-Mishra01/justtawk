import { ContentCard } from '@/components/shared/ContentCard';
import { features } from '@/lib/data';

export default function FeaturesPage() {
  return (
    <div className="p-4">
      <header className="mb-8 text-center">
        <h1 className="font-headline text-3xl font-bold">Powerful Features</h1>
        <p className="text-muted-foreground">
          Everything you need to succeed, all in one place.
        </p>
      </header>
      <div className="grid gap-6">
        {features.map((feature) => (
          <ContentCard
            key={feature.title}
            icon={feature.icon}
            title={feature.title}
            description={feature.desc}
          />
        ))}
      </div>
    </div>
  );
}
