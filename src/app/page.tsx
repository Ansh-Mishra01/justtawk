import { HeroSection } from '@/components/home/HeroSection';
import { StatsSection } from '@/components/home/StatsSection';
import { WhySection } from '@/components/home/WhySection';
import { SolutionsSection } from '@/components/home/SolutionsSection';
import { FeaturesSection } from '@/components/home/FeaturesSection';
import { home, solutions, features } from '@/lib/data';

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSection data={home.hero} />
      <StatsSection stats={home.stats} />
      <WhySection why={home.why} />
      <SolutionsSection solutions={solutions} />
      <FeaturesSection features={features} />
    </div>
  );
}
