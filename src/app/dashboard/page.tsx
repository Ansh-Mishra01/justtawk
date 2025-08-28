'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Bar, BarChart, CartesianGrid, XAxis, ResponsiveContainer } from 'recharts';
import { Button } from '@/components/ui/button';
import { Phone, PhoneMissed, PhoneForwarded, FileClock, FileCheck, MessageSquare, Plus, FileText, Bot } from 'lucide-react';

const monthlyQueriesData = [
    { month: 'Jan', queries: 400 },
    { month: 'Feb', queries: 300 },
    { month: 'Mar', queries: 600 },
    { month: 'Apr', queries: 800 },
    { month: 'May', queries: 500 },
    { month: 'Jun', queries: 700 },
];

export default function DashboardPage() {
  return (
    <div className="p-4 space-y-6">
      {/* Summary Section */}
      <section className="grid grid-cols-3 gap-3">
        <Card className="text-center">
            <CardContent className="p-3">
                <Phone className="h-6 w-6 text-green-500 mx-auto mb-1"/>
                <p className="text-lg font-bold">98</p>
                <p className="text-xs text-muted-foreground">Connected</p>
            </CardContent>
        </Card>
        <Card className="text-center">
            <CardContent className="p-3">
                <PhoneMissed className="h-6 w-6 text-red-500 mx-auto mb-1"/>
                <p className="text-lg font-bold">27</p>
                <p className="text-xs text-muted-foreground">Missed</p>
            </CardContent>
        </Card>
        <Card className="text-center">
            <CardContent className="p-3">
                <PhoneForwarded className="h-6 w-6 text-accent-orange mx-auto mb-1"/>
                <p className="text-lg font-bold">12</p>
                <p className="text-xs text-muted-foreground">Pending</p>
            </CardContent>
        </Card>
      </section>
      
      {/* Customer Queries Chart */}
       <Card>
        <CardHeader>
          <CardTitle className="font-headline">Customer Queries</CardTitle>
          <CardDescription>Monthly Trend</CardDescription>
        </CardHeader>
        <CardContent>
           <ResponsiveContainer width="100%" height={150}>
            <BarChart data={monthlyQueriesData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="month" fontSize={12} tickLine={false} axisLine={false} />
              <Bar dataKey="queries" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Tickets Overview */}
      <section className="grid grid-cols-2 gap-4">
           <Card>
                <CardContent className="p-4 flex items-center gap-4">
                    <FileClock className="h-7 w-7 text-accent-orange"/>
                    <div>
                        <p className="text-2xl font-bold">15</p>
                        <p className="text-sm text-muted-foreground">Pending</p>
                    </div>
                </CardContent>
           </Card>
            <Card>
                <CardContent className="p-4 flex items-center gap-4">
                    <FileCheck className="h-7 w-7 text-green-500"/>
                    <div>
                        <p className="text-2xl font-bold">35</p>
                        <p className="text-sm text-muted-foreground">Resolved</p>
                    </div>
                </CardContent>
            </Card>
       </section>

      {/* Quick Actions */}
       <section>
          <div className="grid grid-cols-3 gap-3">
             <Button variant="outline"><MessageSquare className="mr-2"/>Start Chat</Button>
             <Button variant="outline"><Plus className="mr-2"/>Create Ticket</Button>
             <Button variant="outline"><FileText className="mr-2"/>View Report</Button>
          </div>
       </section>

    </div>
  );
}
