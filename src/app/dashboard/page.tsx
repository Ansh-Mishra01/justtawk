'use client';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Phone, PhoneMissed, PhoneForwarded, FileCheck, FileClock, FileQuestion, Users } from 'lucide-react';

const monthlyQueriesData = [
    { month: 'Jan', queries: 400 },
    { month: 'Feb', queries: 300 },
    { month: 'Mar', queries: 600 },
    { month: 'Apr', queries: 800 },
    { month: 'May', queries: 500 },
    { month: 'Jun', queries: 700 },
];

const agents = [
    { name: 'Ravi Kumar', status: 'Online', tickets: 5 },
    { name: 'Priya Sharma', status: 'Offline', tickets: 2 },
    { name: 'Amit Singh', status: 'On Call', tickets: 8 },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold font-headline">Dashboard</h1>
      
      {/* Call Details */}
      <Card>
        <CardHeader>
          <CardTitle>Call Details</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-3 gap-4 text-center">
            <div className="flex flex-col items-center gap-2">
                <Phone className="h-6 w-6 text-primary"/>
                <p className="text-2xl font-bold">125</p>
                <p className="text-sm text-muted-foreground">All</p>
            </div>
             <div className="flex flex-col items-center gap-2">
                <PhoneForwarded className="h-6 w-6 text-green-500"/>
                <p className="text-2xl font-bold">98</p>
                <p className="text-sm text-muted-foreground">Connected</p>
            </div>
             <div className="flex flex-col items-center gap-2">
                <PhoneMissed className="h-6 w-6 text-red-500"/>
                <p className="text-2xl font-bold">27</p>
                <p className="text-sm text-muted-foreground">Missed</p>
            </div>
        </CardContent>
      </Card>
      
      {/* Net Customer Queries */}
       <Card>
        <CardHeader>
          <CardTitle>Net Customer Queries</CardTitle>
          <CardDescription>Month by Month</CardDescription>
        </CardHeader>
        <CardContent>
           <ResponsiveContainer width="100%" height={200}>
            <BarChart data={monthlyQueriesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="queries" fill="hsl(var(--primary))" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Ticket Summary */}
       <Card>
        <CardHeader>
          <CardTitle>Ticket Summary</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
             <div className="flex flex-col items-center gap-2">
                <FileQuestion className="h-6 w-6 text-primary"/>
                <p className="text-xl font-bold">50</p>
                <p className="text-xs text-muted-foreground">All</p>
            </div>
            <div className="flex flex-col items-center gap-2">
                <FileClock className="h-6 w-6 text-yellow-500"/>
                <p className="text-xl font-bold">15</p>
                <p className="text-xs text-muted-foreground">Pending</p>
            </div>
            <div className="flex flex-col items-center gap-2">
                <FileCheck className="h-6 w-6 text-blue-500"/>
                <p className="text-xl font-bold">25</p>
                <p className="text-xs text-muted-foreground">Completed</p>
            </div>
            <div className="flex flex-col items-center gap-2">
                <FileCheck className="h-6 w-6 text-green-500"/>
                <p className="text-xl font-bold">10</p>
                <p className="text-xs text-muted-foreground">Resolved</p>
            </div>
        </CardContent>
      </Card>

      {/* Agent List */}
       <Card>
        <CardHeader>
          <CardTitle>Agents</CardTitle>
        </CardHeader>
        <CardContent>
           <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {agents.map((agent) => (
                <TableRow key={agent.name}>
                  <TableCell className="font-medium">{agent.name}</TableCell>
                  <TableCell>
                     <Badge variant={agent.status === 'Online' ? 'default' : 'secondary'} className={cn({'bg-green-500 text-white': agent.status === 'Online', 'bg-yellow-500 text-white': agent.status === 'On Call'})}>{agent.status}</Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="outline" size="sm">Assign Ticket</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
