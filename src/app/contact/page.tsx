'use client';

import { ContactForm } from '@/components/contact/ContactForm';
import { SmartReplyTool } from '@/components/ai/SmartReplyTool';
import { contact } from '@/lib/data';
import { useRegion } from '@/hooks/useRegion';
import { Card, CardContent } from '@/components/ui/card';
import { Mail, MapPin, Phone } from 'lucide-react';

export default function ContactPage() {
  const { region } = useRegion();

  return (
    <div className="p-4 space-y-8">
      <header className="text-center">
        <h1 className="font-headline text-3xl font-bold">Get in Touch</h1>
        <p className="text-muted-foreground">
          We're here to help. Contact us anytime.
        </p>
      </header>

      <ContactForm />

      <Card>
        <CardContent className="p-6 space-y-4">
          <div className="flex items-center gap-4">
            <Mail className="h-5 w-5 text-primary" />
            <a href={`mailto:${contact.email}`} className="text-foreground hover:underline">
              {contact.email}
            </a>
          </div>
          <div className="flex items-center gap-4">
            <Phone className="h-5 w-5 text-primary" />
            <a href={`tel:${contact.phone[region]}`} className="text-foreground hover:underline">
              {contact.phone[region]}
            </a>
          </div>
          <div className="flex items-center gap-4">
            <MapPin className="h-5 w-5 text-primary" />
            <p className="text-foreground">
              {region === 'IN' ? contact.offices.india : contact.offices.uae}
            </p>
          </div>
        </CardContent>
      </Card>
      
      <SmartReplyTool />
    </div>
  );
}
