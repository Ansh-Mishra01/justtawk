'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Bot, User, Plus } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

type TicketStatus = 'Pending' | 'Completed' | 'Resolved';

type Ticket = {
  id: number;
  title: string;
  status: TicketStatus;
  date: string;
  requester: string;
};

const aiTickets: Ticket[] = [
  { id: 1, title: "Password reset assistance", status: 'Resolved', date: '2024-07-28', requester: 'AI System' },
  { id: 4, title: "Order status inquiry", status: 'Resolved', date: '2024-07-27', requester: 'AI System' },
];

const agentTickets: Ticket[] = [
  { id: 2, title: "Complaint about delivery", status: 'Pending', date: '2024-07-28', requester: 'Priya Sharma' },
  { id: 3, title: "Feature request for app", status: 'Completed', date: '2024-07-27', requester: 'Amit Kumar' },
  { id: 5, title: "Billing question", status: 'Pending', date: '2024-07-26', requester: 'Sunita Rai' },
];

const statusColors: Record<TicketStatus, string> = {
  Pending: 'bg-accent-orange text-white',
  Completed: 'bg-blue-500 text-white',
  Resolved: 'bg-green-500 text-white',
};

const TicketCard = ({ ticket }: { ticket: Ticket }) => (
    <Card>
        <CardHeader className="pb-2">
            <CardTitle className="text-base">{ticket.title}</CardTitle>
            <CardDescription className="text-xs">{ticket.requester}</CardDescription>
        </CardHeader>
        <CardContent className="flex justify-between items-center text-sm text-muted-foreground">
             <Badge
                variant="default"
                className={cn('text-xs', statusColors[ticket.status])}
             >
                {ticket.status}
             </Badge>
            <span className="text-xs">{ticket.date}</span>
        </CardContent>
    </Card>
);

export default function TicketsPage() {
  return (
    <div className="h-full flex flex-col">
        <div className="p-4">
            <h1 className="text-2xl font-bold font-headline">Tickets</h1>
        </div>
       
       <Tabs defaultValue="agent" className="flex-1 flex flex-col">
         <TabsList className="grid w-full grid-cols-2 mx-4">
           <TabsTrigger value="agent"><User className="mr-2"/>Agent Tickets</TabsTrigger>
           <TabsTrigger value="ai"><Bot className="mr-2"/>AI Tickets</TabsTrigger>
         </TabsList>
         <TabsContent value="agent" className="flex-1 overflow-y-auto p-4 space-y-4">
            {agentTickets.map(ticket => <TicketCard key={ticket.id} ticket={ticket} />)}
         </TabsContent>
         <TabsContent value="ai" className="flex-1 overflow-y-auto p-4 space-y-4">
            {aiTickets.map(ticket => <TicketCard key={ticket.id} ticket={ticket} />)}
         </TabsContent>
       </Tabs>

       <Button size="lg" className="fixed bottom-24 right-4 z-20 h-16 w-16 rounded-full shadow-lg">
         <Plus className="h-8 w-8" />
       </Button>
    </div>
  );
}
