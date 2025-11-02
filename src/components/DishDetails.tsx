import { Star, IndianRupee, Heart, ArrowLeft } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { dishes, reviews } from '../data/mockData';
import { useState } from 'react';

interface DishDetailsProps {
  dishId: string;
  onBack: () => void;
}

export function DishDetails({ dishId, onBack }: DishDetailsProps) {
  const [isFavorite, setIsFavorite] = useState(false);
  const dish = dishes.find((d) => d.id === dishId);
  const dishReviews = reviews.filter((r) => r.dishId === dishId);

  if (!dish) {
    return (
      <div className="container px-4 py-12">
        <p>Dish not found</p>
        <Button onClick={onBack} className="mt-4">Go Back</Button>
      </div>
    );
  }

  return (
    <div className="container px-4 py-12">
      <Button variant="ghost" onClick={onBack} className="mb-6">
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back to Menu
      </Button>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-lg">
          <ImageWithFallback
            src={dish.image}
            alt={dish.name}
            className="h-full w-full object-cover"
          />
        </div>

        <div>
          <div className="flex items-start justify-between mb-4">
            <div>
              <h1 className="mb-2">{dish.name}</h1>
              <Badge className="capitalize">{dish.category}</Badge>
            </div>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setIsFavorite(!isFavorite)}
              className={isFavorite ? 'bg-red-50' : ''}
            >
              <Heart
                className={`h-5 w-5 ${isFavorite ? 'fill-red-500 stroke-red-500' : ''}`}
              />
            </Button>
          </div>

          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center gap-1">
              <Star className="h-5 w-5 fill-yellow-400 stroke-yellow-400" />
              <span>{dish.rating} / 5.0</span>
            </div>
            <Separator orientation="vertical" className="h-6" />
            <div className="flex items-center gap-1">
              <IndianRupee className="h-5 w-5" />
              <span>{dish.price}</span>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="mb-2">Description</h3>
            <p className="text-muted-foreground">{dish.description}</p>
          </div>

          <div className="mb-6">
            <h3 className="mb-2">Ingredients</h3>
            <div className="flex flex-wrap gap-2">
              {dish.ingredients.map((ingredient, index) => (
                <Badge key={index} variant="secondary">
                  {ingredient}
                </Badge>
              ))}
            </div>
          </div>

          <Button size="lg" className="w-full">
            Add to Favorites
          </Button>
        </div>
      </div>

      <div className="mt-12">
        <h2 className="mb-6">Customer Reviews ({dishReviews.length})</h2>
        
        {dishReviews.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center text-muted-foreground">
              No reviews yet. Be the first to review this dish!
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4">
            {dishReviews.map((review) => (
              <Card key={review.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle>{review.userName}</CardTitle>
                      <p className="text-muted-foreground">
                        {new Date(review.date).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                        })}
                      </p>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 stroke-yellow-400" />
                      <span>{review.rating}</span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">{review.comment}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
