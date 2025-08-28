'use client';

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Phone, PhoneMissed, PhoneIncoming } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';

type CallStatus = 'Connected' | 'Missed';

type CallLog = {
  id: number;
  caller: string;
  number: string;
  status: CallStatus;
  time: string;
};

const callLogs: CallLog[] = [
  { id: 1, caller: 'Rohan Sharma', number: '+91 9876543210', status: 'Connected', time: '10:45 AM' },
  { id: 2, caller: 'Priya Patel', number: '+91 8765432109', status: 'Missed', time: '10:30 AM' },
  { id: 3, caller: 'Amit Kumar', number: '+91 7654321098', status: 'Connected', time: 'Yesterday' },
  { id: 4, caller: 'Sneha Reddy', number: '+91 6543210987', status: 'Connected', time: 'Yesterday' },
  { id: 5, caller: 'Unknown', number: '+91 5432109876', status: 'Missed', time: '2 days ago' },
];

const statusIcons: Record<CallStatus, React.ElementType> = {
  Connected: PhoneIncoming,
  Missed: PhoneMissed,
};

const statusColors: Record<CallStatus, string> = {
    Connected: 'text-green-500',
    Missed: 'text-red-500',
}

export default function CallLogsPage() {
  const [filter, setFilter] = useState<string>('All');

  const filteredLogs = callLogs.filter(
    (log) => filter === 'All' || log.status === filter
  );

  return (
    <div className="p-4 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold font-headline">Call Logs</h1>
        <Select value={filter} onValueChange={setFilter}>
          <SelectTrigger className="w-[150px]">
            <SelectValue placeholder="Filter..." />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="All">All Calls</SelectItem>
            <SelectItem value="Connected">Connected</SelectItem>
            <SelectItem value="Missed">Missed</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-3">
        {filteredLogs.map((log) => {
           const Icon = statusIcons[log.status];
           return (
            <Card key={log.id}>
                <CardContent className="p-3 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Icon className={cn("h-6 w-6", statusColors[log.status])} />
                        <div>
                            <p className="font-semibold">{log.caller}</p>
                            <p className="text-sm text-muted-foreground">{log.number}</p>
                        </div>
                    </div>
                    <p className="text-xs text-muted-foreground">{log.time}</p>
                </CardContent>
            </Card>
           )
        })}
      </div>
    </div>
  );
}
