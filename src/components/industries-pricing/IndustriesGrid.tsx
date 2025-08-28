'use client';

import type { Industry } from '@/lib/types';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from '@/components/ui/dialog';

interface IndustriesGridProps {
  industries: Industry[];
}

export function IndustriesGrid({ industries }: IndustriesGridProps) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
      {industries.map(({ icon: Icon, title, usecase }) => (
        <Dialog key={title}>
          <DialogTrigger asChild>
            <Card className="transform cursor-pointer text-center transition-transform duration-300 hover:scale-105 hover:shadow-xl">
              <CardHeader className="items-center pb-2">
                <div className="mb-2 rounded-lg bg-primary/10 p-3">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="font-headline text-base">{title}</CardTitle>
              </CardHeader>
            </Card>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
                <div className="flex items-center gap-4 mb-4">
                    <div className="rounded-lg bg-primary/10 p-3">
                        <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <DialogTitle className="font-headline text-2xl">{title}</DialogTitle>
                </div>
              <DialogDescription className="text-lg text-foreground">
                <strong>Use Case:</strong> {usecase}
              </DialogDescription>
            </DialogHeader>
          </DialogContent>
        </Dialog>
      ))}
    </div>
  );
}
