import { Star, IndianRupee } from 'lucide-react';
import { Card, CardContent, CardFooter } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import type { Dish } from '../data/mockData';

interface DishCardProps {
  dish: Dish;
  onViewDetails: (dishId: string) => void;
}

export function DishCard({ dish, onViewDetails }: DishCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative aspect-[4/3] overflow-hidden">
        <ImageWithFallback
          src={dish.image}
          alt={dish.name}
          className="h-full w-full object-cover transition-transform hover:scale-105"
        />
        {dish.isSpecial && (
          <Badge className="absolute top-2 right-2 bg-primary">Today's Special</Badge>
        )}
      </div>
      
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3>{dish.name}</h3>
          <div className="flex items-center gap-1 shrink-0">
            <Star className="h-4 w-4 fill-yellow-400 stroke-yellow-400" />
            <span>{dish.rating}</span>
          </div>
        </div>
        
        <p className="text-muted-foreground line-clamp-2 mb-3">
          {dish.description}
        </p>
        
        <div className="flex items-center gap-1">
          <IndianRupee className="h-4 w-4" />
          <span>{dish.price}</span>
        </div>
      </CardContent>
      
      <CardFooter className="p-4 pt-0">
        <Button 
          className="w-full" 
          onClick={() => onViewDetails(dish.id)}
        >
          View Details
        </Button>
      </CardFooter>
    </Card>
  );
}
