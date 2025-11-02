import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { DishCard } from './DishCard';
import { dishes } from '../data/mockData';

interface MenuPageProps {
  onViewDetails: (dishId: string) => void;
}

export function MenuPage({ onViewDetails }: MenuPageProps) {
  const vegDishes = dishes.filter((d) => d.category === 'veg');
  const nonVegDishes = dishes.filter((d) => d.category === 'non-veg');
  const snacks = dishes.filter((d) => d.category === 'snacks');
  const beverages = dishes.filter((d) => d.category === 'beverages');

  return (
    <div className="container px-4 py-12">
      <div className="mb-8">
        <h1 className="mb-2">Our Menu</h1>
        <p className="text-muted-foreground">
          Explore our wide variety of delicious dishes
        </p>
      </div>

      <Tabs defaultValue="veg" className="w-full">
        <TabsList className="grid w-full max-w-2xl mx-auto grid-cols-4 mb-8">
          <TabsTrigger value="veg">🥗 Veg</TabsTrigger>
          <TabsTrigger value="non-veg">🍗 Non-Veg</TabsTrigger>
          <TabsTrigger value="snacks">🍞 Snacks</TabsTrigger>
          <TabsTrigger value="beverages">☕ Beverages</TabsTrigger>
        </TabsList>

        <TabsContent value="veg">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {vegDishes.map((dish) => (
              <DishCard
                key={dish.id}
                dish={dish}
                onViewDetails={onViewDetails}
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="non-veg">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {nonVegDishes.map((dish) => (
              <DishCard
                key={dish.id}
                dish={dish}
                onViewDetails={onViewDetails}
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="snacks">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {snacks.map((dish) => (
              <DishCard
                key={dish.id}
                dish={dish}
                onViewDetails={onViewDetails}
              />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="beverages">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {beverages.map((dish) => (
              <DishCard
                key={dish.id}
                dish={dish}
                onViewDetails={onViewDetails}
              />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
