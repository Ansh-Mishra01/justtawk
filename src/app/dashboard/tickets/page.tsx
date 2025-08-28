'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Bot, User } from 'lucide-react';
import { cn } from '@/lib/utils';

type Ticket = {
  id: number;
  title: string;
  type: 'AI' | 'Agent';
  status: 'Pending' | 'Completed' | 'Resolved';
  date: string;
};

const tickets: Ticket[] = [
  { id: 1, title: "Order status inquiry", type: 'AI', status: 'Resolved', date: '2024-07-28' },
  { id: 2, title: "Complaint about delivery", type: 'Agent', status: 'Pending', date: '2024-07-28' },
  { id: 3, title: "Feature request for app", type: 'Agent', status: 'Completed', date: '2024-07-27' },
  { id: 4, title: "Password reset assistance", type: 'AI', status: 'Resolved', date: '2024-07-27' },
  { id: 5, title: "Billing question", type: 'Agent', status: 'Pending', date: '2024-07-26' },
];

const TicketCard = ({ ticket }: { ticket: Ticket }) => (
    <Card>
        <CardHeader>
            <CardTitle className="text-base flex justify-between items-start">
                <span>{ticket.title}</span>
                 <Badge
                    variant={
                        ticket.status === 'Resolved' ? 'default' :
                        ticket.status === 'Pending' ? 'destructive' : 'secondary'
                    }
                    className={cn({
                        'bg-green-500 text-white': ticket.status === 'Resolved',
                        'bg-yellow-500 text-white': ticket.status === 'Pending',
                        'bg-blue-500 text-white': ticket.status === 'Completed',
                    })}
                >
                    {ticket.status}
                </Badge>
            </CardTitle>
        </CardHeader>
        <CardContent className="flex justify-between items-center text-sm text-muted-foreground">
             <div className="flex items-center gap-2">
                {ticket.type === 'AI' ? <Bot className="h-4 w-4 text-primary" /> : <User className="h-4 w-4 text-accent" />}
                <span>{ticket.type} Ticket</span>
            </div>
            <span>{ticket.date}</span>
        </CardContent>
    </Card>
);


export default function TicketsPage() {
  const [filter, setFilter] = useState('All');

  const filteredTickets = tickets.filter(
    (ticket) => filter === 'All' || ticket.status === filter
  );

  return (
    <div className="space-y-6">
       <h1 className="text-2xl font-bold font-headline">Tickets</h1>
       
       <Tabs defaultValue="all" onValueChange={setFilter} className="w-full">
         <TabsList className="grid w-full grid-cols-4">
           <TabsTrigger value="All">All</TabsTrigger>
           <TabsTrigger value="Pending">Pending</TabsTrigger>
           <TabsTrigger value="Completed">Completed</TabsTrigger>
           <TabsTrigger value="Resolved">Resolved</TabsTrigger>
         </TabsList>
         <div className="pt-6 space-y-4">
            {filteredTickets.map(ticket => (
                <TicketCard key={ticket.id} ticket={ticket} />
            ))}
         </div>
       </Tabs>
    </div>
  );
}
