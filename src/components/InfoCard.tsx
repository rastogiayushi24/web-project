import { Card, CardContent } from './ui/card';
import { LucideIcon } from 'lucide-react';

interface InfoCardProps {
  icon: LucideIcon;
  title: string;
  value: string;
  color?: string;
}

export function InfoCard({ icon: Icon, title, value, color = 'text-primary' }: InfoCardProps) {
  return (
    <Card className="bg-accent">
      <CardContent className="p-6">
        <div className="flex items-center gap-4">
          <div className={`flex h-12 w-12 items-center justify-center rounded-lg bg-white ${color}`}>
            <Icon className="h-6 w-6" />
          </div>
          <div>
            <p className="text-muted-foreground">{title}</p>
            <p className="mt-1">{value}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
