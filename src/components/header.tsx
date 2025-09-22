'use client';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Bus, Loader2, UploadCloud, User } from 'lucide-react';

type HeaderProps = {
  collectorId: string;
  queueCount: number;
  onSync: () => void;
  isSyncing: boolean;
};

export function Header({
  collectorId,
  queueCount,
  onSync,
  isSyncing,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-10 bg-background/80 backdrop-blur-sm">
      <div className="container mx-auto p-4">
        <Card className="shadow-md">
            <CardContent className="p-4 flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary rounded-lg">
                        <Bus className="h-6 w-6 text-primary-foreground" />
                    </div>
                    <h1 className="text-2xl font-bold font-headline text-primary">City StopSync</h1>
                </div>

                <div className="flex items-center gap-4 w-full md:w-auto">
                    <div className="flex items-center gap-2 text-sm font-medium">
                      <User className="h-5 w-5 text-muted-foreground"/>
                      <span>{collectorId}</span>
                    </div>

                    <Button onClick={onSync} disabled={isSyncing || queueCount === 0}>
                        {isSyncing ? (
                            <Loader2 className="animate-spin" />
                        ) : (
                            <UploadCloud className="mr-2" />
                        )}
                        Sync
                        {queueCount > 0 && (
                        <Badge variant="secondary" className="ml-2 bg-accent text-accent-foreground">
                            {queueCount}
                        </Badge>
                        )}
                    </Button>
                </div>
            </CardContent>
        </Card>
      </div>
    </header>
  );
}
