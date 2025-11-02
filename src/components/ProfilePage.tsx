import { User, Heart, Star, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { dishes } from '../data/mockData';

interface ProfilePageProps {
  user: {
    name: string;
    email: string;
    rollNumber: string;
    gender: 'male' | 'female';
  };
}

export function ProfilePage({ user }: ProfilePageProps) {
  const favoriteDishes = dishes.filter((d) => d.isTopRated).slice(0, 3);
  
  const ratingHistory = [
    { dish: 'Chicken Biryani', rating: 5, date: '2025-10-28' },
    { dish: 'Paneer Butter Masala', rating: 5, date: '2025-10-30' },
    { dish: 'Masala Dosa', rating: 5, date: '2025-11-01' },
  ];

  return (
    <div className="container px-4 py-12">
      <div className="max-w-4xl mx-auto">
        <Card className="mb-8">
          <CardContent className="p-8">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
              <Avatar className="h-24 w-24">
                <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}&gender=${user.gender}`} />
                <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
              </Avatar>
              
              <div className="flex-1 text-center md:text-left">
                <h1 className="mb-2">{user.name}</h1>
                <p className="text-muted-foreground mb-2">{user.email}</p>
                <p className="text-muted-foreground mb-4">Roll No: {user.rollNumber}</p>
                
                <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                  <div className="flex items-center gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Heart className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-muted-foreground">Favorites</p>
                      <p>{favoriteDishes.length}</p>
                    </div>
                  </div>
                  
                  <Separator orientation="vertical" className="h-16 hidden md:block" />
                  
                  <div className="flex items-center gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Star className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-muted-foreground">Reviews</p>
                      <p>{ratingHistory.length}</p>
                    </div>
                  </div>
                  
                  <Separator orientation="vertical" className="h-16 hidden md:block" />
                  
                  <div className="flex items-center gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      <Calendar className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-muted-foreground">Member Since</p>
                      <p>Jan 2023</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-8 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="h-5 w-5 text-primary" />
                Favorite Dishes
              </CardTitle>
            </CardHeader>
            <CardContent>
              {favoriteDishes.length === 0 ? (
                <p className="text-center text-muted-foreground py-8">
                  No favorite dishes yet
                </p>
              ) : (
                <div className="space-y-4">
                  {favoriteDishes.map((dish) => (
                    <div key={dish.id} className="flex items-center gap-4">
                      <img
                        src={dish.image}
                        alt={dish.name}
                        className="h-16 w-16 rounded-lg object-cover"
                      />
                      <div className="flex-1">
                        <h4>{dish.name}</h4>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant="secondary" className="capitalize">
                            {dish.category}
                          </Badge>
                          <div className="flex items-center gap-1">
                            <Star className="h-3 w-3 fill-yellow-400 stroke-yellow-400" />
                            <span>{dish.rating}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Star className="h-5 w-5 text-primary" />
                Rating History
              </CardTitle>
            </CardHeader>
            <CardContent>
              {ratingHistory.length === 0 ? (
                <p className="text-center text-muted-foreground py-8">
                  No ratings yet
                </p>
              ) : (
                <div className="space-y-4">
                  {ratingHistory.map((item, index) => (
                    <div key={index} className="flex items-start justify-between gap-4 pb-4 border-b last:border-0">
                      <div className="flex-1">
                        <h4>{item.dish}</h4>
                        <p className="text-muted-foreground">
                          {new Date(item.date).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric',
                          })}
                        </p>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className="h-4 w-4 fill-yellow-400 stroke-yellow-400" />
                        <span>{item.rating}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
