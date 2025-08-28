'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { ChevronRight, Bot, PenSquare, FileText, Loader2 } from 'lucide-react';
import { industries } from '@/lib/data';
import { cn } from '@/lib/utils';

const industryQuestions: Record<string, string[]> = {
  'E-commerce': ['Track order status?', 'Return policy?', 'Payment options?'],
  'Healthcare': ['Book an appointment?', 'Insurance coverage?', 'Lab results?'],
  'Education': ['Admission process?', 'Course details?', 'Fee structure?'],
  'Finance': ['Loan status?', 'Account balance?', 'KYC update?'],
  'Hospitality': ['Check booking?', 'Request room service?', 'Local attractions?'],
  'SaaS': ['Pricing plans?', 'Feature request?', 'Technical support?'],
};

export default function SetupCallCentrePage() {
  const router = useRouter();
  const [setupMethod, setSetupMethod] = useState<'template' | 'own' | 'ai' | null>(null);
  const [selectedIndustry, setSelectedIndustry] = useState<string>('');
  const [questions, setQuestions] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleIndustryChange = (industryTitle: string) => {
    setSelectedIndustry(industryTitle);
    setQuestions(industryQuestions[industryTitle] || []);
  };
  
  const handleCompleteSetup = () => {
    setIsLoading(true);
    // Simulate final setup
    setTimeout(() => {
        router.push('/login/success');
    }, 2000);
  }

  return (
    <div className="p-4 space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Setup Your Call Centre</CardTitle>
          <CardDescription>Choose a method to configure your customer support questions.</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Button variant={setupMethod === 'template' ? 'default' : 'outline'} onClick={() => setSetupMethod('template')} className="h-24 flex-col gap-2">
            <FileText />
            <span>Select Template</span>
          </Button>
          <Button variant={setupMethod === 'own' ? 'default' : 'outline'} onClick={() => setSetupMethod('own')} className="h-24 flex-col gap-2">
            <PenSquare />
            <span>Build Own</span>
          </Button>
          <Button variant={setupMethod === 'ai' ? 'default' : 'outline'} onClick={() => setSetupMethod('ai')} className="h-24 flex-col gap-2">
            <Bot />
            <span>Build with AI</span>
          </Button>
        </CardContent>
      </Card>

      {setupMethod && (
        <Card>
          <CardHeader>
            <CardTitle className="font-headline text-xl">Configure Questions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Select onValueChange={handleIndustryChange} value={selectedIndustry}>
              <SelectTrigger>
                <SelectValue placeholder="Select Industry" />
              </SelectTrigger>
              <SelectContent>
                {industries.map((industry) => (
                  <SelectItem key={industry.title} value={industry.title}>
                    {industry.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {questions.length > 0 && (
              <div className="space-y-2 rounded-md border p-4">
                <h4 className="font-semibold">Suggested Questions for {selectedIndustry}:</h4>
                {questions.map((q) => (
                  <div key={q} className="flex items-center space-x-2">
                    <Checkbox id={q} defaultChecked />
                    <Label htmlFor={q} className="font-normal">{q}</Label>
                  </div>
                ))}
              </div>
            )}
             <div>
                <Label>Assign a Customer Care Number</Label>
                <p className="text-xs text-muted-foreground pb-2">This will be your dedicated support line.</p>
                <Input value="+91 9988776655" disabled />
              </div>
          </CardContent>
        </Card>
      )}

      <Button 
        className="w-full font-bold" 
        size="lg" 
        disabled={!selectedIndustry || isLoading} 
        onClick={handleCompleteSetup}
    >
        {isLoading ? <Loader2 className="animate-spin" /> : <>Complete Setup <ChevronRight /></>}
      </Button>
    </div>
  );
}
