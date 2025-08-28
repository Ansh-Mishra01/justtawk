import { ContentCard } from '@/components/shared/ContentCard';
import { solutions } from '@/lib/data';

export default function SolutionsPage() {
  return (
    <div className="p-4">
      <header className="mb-8 text-center">
        <h1 className="font-headline text-3xl font-bold">Our Solutions</h1>
        <p className="text-muted-foreground">
          Tools to elevate your customer communication.
        </p>
      </header>
      <div className="grid gap-6">
        {solutions.map((solution) => (
          <ContentCard
            key={solution.title}
            icon={solution.icon}
            title={solution.title}
            description={solution.desc}
          />
        ))}
      </div>
    </div>
  );
}
