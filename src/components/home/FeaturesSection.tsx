import type { Feature } from '@/lib/types';
import Image from 'next/image';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Lock } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

interface FeaturesSectionProps {
  features: Feature[];
}

const featureContent: Record<string, React.ReactNode> = {
  'Widget Customization': (
    <div className="space-y-2">
      <p>Match your brand identity perfectly with customizable colors, logos, and positioning.</p>
      <Image
        src="https://picsum.photos/600/200"
        alt="Widget Customization Visual"
        width={600}
        height={200}
        data-ai-hint="interface settings"
        className="rounded-md border"
      />
    </div>
  ),
  'AI Suggestions': (
     <div className="space-y-2">
        <p>Speed up response times with intelligent, context-aware reply suggestions for your agents.</p>
        <div className="p-2 space-y-2 text-sm">
            <div className="bg-muted p-2 rounded-md">"How can I track my order?"</div>
            <div className="bg-accent text-accent-foreground p-2 rounded-md">"Your order #12345 is out for delivery."</div>
            <div className="bg-accent text-accent-foreground p-2 rounded-md">"You can track it here: [link]"</div>
        </div>
    </div>
  ),
  'Team Collaboration': (
    <p>Assign conversations, leave internal notes, and manage agent roles and permissions effortlessly.</p>
  ),
  'Analytics Dashboard': (
     <div className="space-y-2">
      <p>Monitor key metrics like response time, customer satisfaction, and conversation volume.</p>
      <Image
        src="https://picsum.photos/600/300"
        alt="Analytics Chart"
        width={600}
        height={300}
        data-ai-hint="dashboard chart"
        className="rounded-md border"
      />
    </div>
  ),
  'Security & Privacy': (
    <div className="flex items-center gap-4">
        <Lock className="h-8 w-8 text-primary" />
        <p>All conversations are end-to-end encrypted, ensuring your data and your customers' data remains secure.</p>
    </div>
  ),
};

export function FeaturesSection({ features }: FeaturesSectionProps) {
  return (
    <div className="space-y-8 bg-background px-4 py-12 md:px-6">
      <div className="text-center">
        <h2 className="font-headline text-2xl font-bold">Powerful Features</h2>
        <p className="text-muted-foreground">Everything you need to succeed, all in one place.</p>
      </div>

      <Accordion type="single" collapsible className="w-full" defaultValue="item-0">
        {features.map(({ icon: Icon, title, desc }, index) => (
          <AccordionItem key={title} value={`item-${index}`}>
            <AccordionTrigger className="hover:no-underline">
              <div className="flex items-center gap-3">
                <Icon className="h-5 w-5 text-primary" />
                <span className="font-semibold text-foreground">{title}</span>
              </div>
            </AccordionTrigger>
            <AccordionContent>
              <Card>
                <CardContent className="p-4 text-muted-foreground">
                  {featureContent[title] || desc}
                </CardContent>
              </Card>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}
