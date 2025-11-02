import { Clock, Users, Star } from 'lucide-react';
import { InfoCard } from './InfoCard';
import { DishCard } from './DishCard';
import { dishes, getCurrentCrowdLevel, getAverageRating } from '../data/mockData';

interface HomePageProps {
  onViewDetails: (dishId: string) => void;
}

export function HomePage({ onViewDetails }: HomePageProps) {
  const specialDishes = dishes.filter((dish) => dish.isSpecial);
  const topRatedDishes = dishes.filter((dish) => dish.isTopRated);
  const crowdLevel = getCurrentCrowdLevel();
  const avgRating = getAverageRating();

  const getCrowdColor = () => {
    if (crowdLevel === 'High') return 'text-red-500';
    if (crowdLevel === 'Medium') return 'text-yellow-500';
    return 'text-green-500';
  };

  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-br from-primary/10 to-primary/5 py-16">
        <div className="container px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="mb-4">Welcome to MITE Food Court 🍴</h1>
            <p className="text-muted-foreground">
              Delicious meals, great prices, and a vibrant atmosphere. Come hungry, leave happy!
            </p>
          </div>
        </div>
      </section>

      <section className="container px-4 py-12">
        <div className="grid gap-6 md:grid-cols-3 mb-12">
          <InfoCard
            icon={Clock}
            title="Opening Hours"
            value="8:00 AM - 9:00 PM"
          />
          <InfoCard
            icon={Users}
            title="Current Crowd Level"
            value={crowdLevel}
            color={getCrowdColor()}
          />
          <InfoCard
            icon={Star}
            title="Average Rating"
            value={`${avgRating} / 5.0`}
          />
        </div>

        <div className="mb-16">
          <div className="mb-8">
            <h2 className="mb-2">Today's Specials</h2>
            <p className="text-muted-foreground">
              Check out our specially curated dishes for today
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {specialDishes.map((dish) => (
              <DishCard
                key={dish.id}
                dish={dish}
                onViewDetails={onViewDetails}
              />
            ))}
          </div>
        </div>

        <div>
          <div className="mb-8">
            <h2 className="mb-2">Top Rated Dishes</h2>
            <p className="text-muted-foreground">
              Student favorites with the highest ratings
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {topRatedDishes.map((dish) => (
              <DishCard
                key={dish.id}
                dish={dish}
                onViewDetails={onViewDetails}
              />
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t bg-accent/50 py-8 mt-12">
        <div className="container px-4">
          <div className="grid gap-8 md:grid-cols-3 text-center md:text-left">
            <div>
              <h4 className="mb-2">About Us</h4>
              <p className="text-muted-foreground">
                Serving delicious meals to MITE students since 2015
              </p>
            </div>
            <div>
              <h4 className="mb-2">Contact</h4>
              <p className="text-muted-foreground">
                Email: foodcourt@mite.ac.in
              </p>
              <p className="text-muted-foreground">
                Phone: +91 98765 43210
              </p>
            </div>
            <div>
              <h4 className="mb-2">Developer Info</h4>
              <p className="text-muted-foreground">
                Built with ❤️ by CS Students
              </p>
              <p className="text-muted-foreground">
                For feedback & suggestions
              </p>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t text-center text-muted-foreground">
            <p>&copy; 2025 MITE Food Court. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
