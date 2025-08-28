'use client';

import { ContactForm } from '@/components/contact/ContactForm';
import { SmartReplyTool } from '@/components/ai/SmartReplyTool';
import { contact } from '@/lib/data';
import { useRegion } from '@/hooks/useRegion';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Mail, MapPin, Phone, MessageCircle, Info, Target, Eye } from 'lucide-react';

export default function ContactAboutPage() {
  const { region } = useRegion();

  return (
    <div className="p-4 space-y-8">
      <header className="text-center">
        <h1 className="font-headline text-3xl font-bold">Contact & About Us</h1>
        <p className="text-muted-foreground">
          Get in touch and learn more about our mission.
        </p>
      </header>

      {/* About Us Section */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
              <Info className="h-8 w-8 text-primary" />
              <div>
                  <CardTitle className="font-headline text-xl">About Justtawk</CardTitle>
                  <CardDescription>Engage. Support. Grow.</CardDescription>
              </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <h3 className="font-bold flex items-center gap-2"><Target className="h-5 w-5 text-accent"/>Our Mission</h3>
            <p className="text-muted-foreground">To empower businesses with seamless, subscription-based communication tools that foster growth and customer loyalty.</p>
          </div>
          <div className="space-y-2">
            <h3 className="font-bold flex items-center gap-2"><Eye className="h-5 w-5 text-accent"/>Our Vision</h3>
            <p className="text-muted-foreground">To become the leading customer communication platform in India and beyond, known for our simplicity, flexibility, and customer-centric approach.</p>
          </div>
           <div className="space-y-2">
            <h3 className="font-bold flex items-center gap-2"><Info className="h-5 w-5 text-accent"/>Our Story</h3>
            <p className="text-muted-foreground">Founded on the principle of transparent, affordable communication solutions, Justtawk is India's first subscription-based platform designed to help businesses of all sizes connect with their customers effectively.</p>
          </div>
        </CardContent>
      </Card>
      
      {/* Contact Form Section */}
      <ContactForm />

      {/* Quick Contact & Location */}
      <Card>
        <CardHeader>
            <CardTitle className="font-headline text-xl">Quick Contact</CardTitle>
        </CardHeader>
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

       {/* Floating Chatbot Button */}
       <Button
        className="fixed bottom-24 right-4 z-20 h-16 w-16 rounded-full bg-gradient-to-r from-primary to-accent shadow-lg"
        size="icon"
        onClick={() => alert('Chatbot opened!')}
       >
         <MessageCircle className="h-8 w-8 text-white" />
       </Button>
    </div>
  );
}
