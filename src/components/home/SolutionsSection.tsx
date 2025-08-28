import type { Solution } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

interface SolutionsSectionProps {
  solutions: Solution[];
}

export function SolutionsSection({ solutions }: SolutionsSectionProps) {
  return (
    <div className="space-y-8 bg-card px-4 py-12 md:px-6">
      <div className="text-center">
        <h2 className="font-headline text-2xl font-bold">Our Solutions</h2>
        <p className="text-muted-foreground">Tools to elevate your customer communication.</p>
      </div>

      <Carousel
        opts={{
          align: 'start',
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent>
          {solutions.map(({ icon: Icon, title, desc }, index) => (
            <CarouselItem key={index}>
              <div className="p-1">
                <Card>
                  <CardHeader className="items-center pb-2 text-center">
                    <div className="mb-3 rounded-full bg-primary/10 p-4">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="font-headline text-xl">{title}</CardTitle>
                  </CardHeader>
                  <CardContent className="px-4 pb-4">
                    <Accordion type="single" collapsible className="w-full">
                      <AccordionItem value={`item-${index}`} className="border-none">
                        <AccordionContent className="text-center text-muted-foreground">
                          {desc}
                        </AccordionContent>
                        <AccordionTrigger className="justify-center text-sm font-semibold text-primary hover:no-underline">
                           Learn More
                        </AccordionTrigger>
                      </AccordionItem>
                    </Accordion>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="ml-12" />
        <CarouselNext className="mr-12" />
      </Carousel>
    </div>
  );
}
