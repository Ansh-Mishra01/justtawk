import type { HomeData } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface WhySectionProps {
  why: HomeData['why'];
}

export function WhySection({ why }: WhySectionProps) {
  return (
    <div className="space-y-8 bg-card px-4 py-12 md:px-6">
      <div className="text-center">
        <h2 className="font-headline text-2xl font-bold">Why Justtawk?</h2>
        <p className="text-muted-foreground">Everything you need, nothing you don't.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        {why.map(({ icon: Icon, title, desc }) => (
          <Card key={title} className="flex flex-col items-center text-center">
            <CardHeader className="items-center pb-2">
              <div className="mb-3 rounded-full bg-primary/10 p-3">
                <Icon className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="font-headline text-lg">{title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{desc}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
