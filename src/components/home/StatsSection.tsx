import type { HomeData } from '@/lib/types';
import { Card, CardContent } from '@/components/ui/card';

interface StatsSectionProps {
  stats: HomeData['stats'];
}

export function StatsSection({ stats }: StatsSectionProps) {
  return (
    <div className="bg-background py-8">
      <div className="grid grid-cols-2 gap-4 px-4 text-center md:grid-cols-4 md:gap-6">
        {stats.map((stat) => (
          <Card key={stat.label} className="py-4">
            <CardContent className="p-0">
              <p className="text-2xl font-bold text-primary">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
