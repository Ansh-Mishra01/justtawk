import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const faqs = {
  "General": [
    { q: "How do I reset my password?", a: "You can reset your password from the login screen by clicking 'Forgot Password'." },
    { q: "How do I update my profile information?", a: "Navigate to the Profile section from the user menu to update your details." }
  ],
  "Billing": [
    { q: "Where can I find my invoices?", a: "All your past invoices are available in the 'Billing' section of your account." },
    { q: "How do I change my payment method?", a: "You can update your payment method under Account > Billing > Payment Methods." }
  ],
  "Technical": [
    { q: "What are the system requirements?", a: "Our platform is web-based and works on all modern browsers like Chrome, Firefox, and Safari." },
    { q: "How do I clear my cache?", a: "Instructions for clearing cache vary by browser. Please refer to your browser's help documentation." }
  ]
};

export default function FaqsPage() {
  return (
    <div className="space-y-6">
       <h1 className="text-2xl font-bold font-headline">Solution FAQs</h1>
       <p className="text-muted-foreground">Find answers to common questions about using Justtawk.</p>
       
       <Accordion type="single" collapsible className="w-full">
         {Object.entries(faqs).map(([category, items], index) => (
            <div key={category}>
                <h2 className="text-lg font-semibold mt-6 mb-2">{category}</h2>
                {items.map((item, itemIndex) => (
                     <AccordionItem key={`${category}-${itemIndex}`} value={`item-${index}-${itemIndex}`}>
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
