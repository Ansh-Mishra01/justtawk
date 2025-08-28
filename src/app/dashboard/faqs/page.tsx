'use client';

import { useState } from 'react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';

type FAQ = {
  q: string;
  a: string;
};

type FAQs = Record<string, FAQ[]>;

const faqs: FAQs = {
  "Onboarding": [
    { q: "How do I set up my account?", a: "Follow the step-by-step guide on the registration page. You'll need your name, company details, and to select an industry." },
    { q: "Can I change my assigned number?", a: "The assigned number is currently fixed, but we are working on providing options for custom numbers in the future." }
  ],
  "Billing": [
    { q: "Where can I find my invoices?", a: "Invoices are available under the 'Pricing' tab. You can view your current plan and subscription details." },
    { q: "How do I upgrade my plan?", a: "You can upgrade your plan anytime from the 'Pricing' tab by selecting a new plan and completing the payment." }
  ],
  "Features": [
    { q: "How does the AI ticket system work?", a: "Our AI automatically categorizes and responds to common queries based on the industry template you selected during setup." },
    { q: "Can I customize the FAQ for my industry?", a: "Currently, the FAQs are predefined. Customization options will be available in a future update." }
  ]
};

export default function FaqsPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredFaqs = Object.entries(faqs).reduce<FAQs>((acc, [category, items]) => {
    const filteredItems = items.filter(
      item =>
        item.q.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.a.toLowerCase().includes(searchTerm.toLowerCase())
    );
    if (filteredItems.length > 0) {
      acc[category] = filteredItems;
    }
    return acc;
  }, {});

  return (
    <div className="p-4 space-y-6">
       <h1 className="text-2xl font-bold font-headline">Solution FAQs</h1>
       
       <div className="relative">
         <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
         <Input 
           type="search" 
           placeholder="Search for answers..."
           className="pl-10"
           value={searchTerm}
           onChange={(e) => setSearchTerm(e.target.value)}
          />
       </div>
       
       <Accordion type="single" collapsible className="w-full">
         {Object.entries(filteredFaqs).map(([category, items]) => (
            <div key={category}>
                <h2 className="text-lg font-semibold mt-6 mb-2">{category}</h2>
                {items.map((item, itemIndex) => (
                     <AccordionItem key={`${category}-${itemIndex}`} value={`item-${category}-${itemIndex}`}>
                        <AccordionTrigger>{item.q}</AccordionTrigger>
                        <AccordionContent>
                           {item.a}
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </div>
         ))}
       </Accordion>
    </div>
  );
}
