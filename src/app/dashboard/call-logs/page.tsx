'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Filter } from 'lucide-react';

const callLogs = [
  { id: 1, from: '+91 1234567890', to: 'Sales', duration: '2:35', date: '2024-07-28', status: 'Connected' },
  { id: 2, from: '+91 2345678901', to: 'Support', duration: '0:45', date: '2024-07-28', status: 'Missed' },
  { id: 3, from: '+91 3456789012', to: 'Support', duration: '5:10', date: '2024-07-27', status: 'Connected' },
  { id: 4, from: '+91 4567890123', to: 'Sales', duration: '1:12', date: '2024-07-27', status: 'Voicemail' },
  { id: 5, from: '+91 5678901234', to: 'General', duration: '3:00', date: '2024-07-26', status: 'Connected' },
];

export default function CallLogsPage() {
  return (
    <div className="space-y-6">
       <h1 className="text-2xl font-bold font-headline">Call Logs</h1>
       <Card>
         <CardHeader>
             <CardTitle>Filter Logs</CardTitle>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
                 <Input type="date" />
                 <Select>
                     <SelectTrigger>
                         <SelectValue placeholder="Filter by status" />
                     </SelectTrigger>
                     <SelectContent>
                         <SelectItem value="connected">Connected</SelectItem>
                         <SelectItem value="missed">Missed</SelectItem>
                         <SelectItem value="voicemail">Voicemail</SelectItem>
                     </SelectContent>
                 </Select>
                 <Button>
                     <Filter className="mr-2" />
                     Apply Filters
                 </Button>
             </div>
         </CardHeader>
         <CardContent>
           <Table>
            <TableHeader>
              <TableRow>
                <TableHead>From</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {callLogs.map((log) => (
                <TableRow key={log.id}>
                  <TableCell className="font-mono">{log.from}</TableCell>
                  <TableCell>{log.date}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        log.status === 'Connected' ? 'default' :
                        log.status === 'Missed' ? 'destructive' : 'secondary'
                      }
                      className={log.status === 'Connected' ? 'bg-green-100 text-green-800' : ''}
                    >
                      {log.status}
                    </Badge>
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
