'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { ChevronRight, Loader2 } from 'lucide-react';
import { industries } from '@/lib/data';

const industryQuestions: Record<string, string[]> = {
  'E-commerce': [
    'What is my order status?',
    'What is your return policy?',
    'What are the available payment options?',
    'How do I cancel my order?',
    'When will my order be delivered?',
  ],
  'Healthcare': [
    'How can I book an appointment?',
    'Is my insurance covered?',
    'How do I get my lab results?',
    'What are your opening hours?',
    'Can I get a prescription refill?',
  ],
  'Education': [
    'What is the admission process?',
    'Can you provide details on the courses?',
    'What is the fee structure?',
    'Do you offer financial aid?',
    'When does the semester start?',
  ],
  'Finance': [
    'What is my loan application status?',
    'What is my account balance?',
    'How can I update my KYC?',
    'What are the interest rates?',
    'How do I report a fraudulent transaction?',
  ],
  'Hospitality': [
    'Can I check my booking details?',
    'How do I request room service?',
    'What are some local attractions?',
    'Do you have airport shuttle service?',
    'What are the check-in and check-out times?',
  ],
  'SaaS': [
    'Can you explain the pricing plans?',
    'How do I submit a feature request?',
    'I need technical support.',
    'How do I reset my password?',
    'Is there a user guide or documentation?',
  ],
};

export default function SetupCallCentrePage() {
  const router = useRouter();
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
  };

  return (
    <div className="p-4 flex flex-col items-center justify-center min-h-full">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle className="font-headline text-2xl text-center">Setup Your Call Centre</CardTitle>
          <CardDescription className="text-center">Select your industry to get started with some common questions.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
            <div>
                <Label>Select Your Industry</Label>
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
            </div>

            {questions.length > 0 && (
            <div className="space-y-3 rounded-md border p-4">
                <h4 className="font-semibold text-muted-foreground">Common Questions for {selectedIndustry}:</h4>
                {questions.map((q) => (
                <div key={q} className="flex items-center space-x-3">
                    <Checkbox id={q} defaultChecked />
                    <Label htmlFor={q} className="font-normal text-sm">{q}</Label>
                </div>
                ))}
            </div>
            )}

            <Button
                className="w-full font-bold"
                size="lg"
                disabled={!selectedIndustry || isLoading}
                onClick={handleCompleteSetup}
            >
                {isLoading ? <Loader2 className="animate-spin" /> : <>Complete Setup <ChevronRight /></>}
            </Button>
        </CardContent>
      </Card>
    </div>
  );
}
