import { Tag, Percent, AlertCircle, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { offers } from '../data/mockData';

export function OffersPage() {
  const getIcon = (type: string) => {
    switch (type) {
      case 'combo':
        return Tag;
      case 'discount':
        return Percent;
      case 'notice':
        return AlertCircle;
      default:
        return Tag;
    }
  };

  const getVariant = (type: string) => {
    switch (type) {
      case 'combo':
        return 'default';
      case 'discount':
        return 'secondary';
      case 'notice':
        return 'destructive';
      default:
        return 'default';
    }
  };

  return (
    <div className="container px-4 py-12">
      <div className="mb-8">
        <h1 className="mb-2">Offers & Announcements</h1>
        <p className="text-muted-foreground">
          Check out our latest deals, combos, and important notices
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {offers.map((offer) => {
          const Icon = getIcon(offer.type);
          return (
            <Card key={offer.id} className="overflow-hidden">
              <div className={`h-2 ${
                offer.type === 'combo' ? 'bg-primary' :
                offer.type === 'discount' ? 'bg-green-500' :
                'bg-red-500'
              }`} />
              <CardHeader>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                      offer.type === 'combo' ? 'bg-primary/10 text-primary' :
                      offer.type === 'discount' ? 'bg-green-100 text-green-600' :
                      'bg-red-100 text-red-600'
                    }`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <CardTitle className="flex-1">{offer.title}</CardTitle>
                  </div>
                  <Badge variant={getVariant(offer.type)} className="capitalize shrink-0">
                    {offer.type}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  {offer.description}
                </p>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span>
                    Valid until:{' '}
                    {new Date(offer.validUntil).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                    })}
                  </span>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
