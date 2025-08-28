'use client';

import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import type { HomeData } from '@/lib/types';
import Link from 'next/link';

interface HeroSectionProps {
  data: HomeData['hero'];
}

export function HeroSection({ data }: HeroSectionProps) {
  const handleCtaClick = (ctaName: string) => {
    // This would ideally integrate with Firebase Analytics
    console.log(`Analytics: CTA Clicked - ${ctaName}`);
  };

  return (
    <div className="bg-card px-6 py-12 text-center md:px-8">
      <h1 className="font-headline text-3xl font-bold tracking-tight text-foreground md:text-4xl">
        {data.headline}
      </h1>
      <p className="mt-4 text-base text-muted-foreground md:text-lg">
        {data.subheadline}
      </p>
      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:justify-center">
        <Button
          size="lg"
          className="bg-gradient-to-r from-primary to-accent font-bold text-white shadow-lg"
          onClick={() => handleCtaClick(data.cta_primary)}
        >
          {data.cta_primary}
          <ArrowRight className="ml-2 h-5 w-5" />
        </Button>
        <Button
          size="lg"
          variant="outline"
          onClick={() => handleCtaClick(data.cta_secondary)}
        >
          {data.cta_secondary}
        </Button>
      </div>
       <div className="mt-12">
        <Link href="/login" passHref>
           <Button
              className="w-full font-bold bg-gradient-to-r from-primary to-accent text-white shadow-lg animate-pulse"
              size="lg"
            >
              Login to Continue
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
        </Link>
      </div>
    </div>
  );
}
