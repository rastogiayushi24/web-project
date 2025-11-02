export interface Dish {
  id: string;
  name: string;
  category: 'veg' | 'non-veg' | 'snacks' | 'beverages';
  price: number;
  rating: number;
  image: string;
  description: string;
  ingredients: string[];
  isSpecial?: boolean;
  isTopRated?: boolean;
}

export interface Review {
  id: string;
  dishId: string;
  userName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Offer {
  id: string;
  title: string;
  description: string;
  validUntil: string;
  type: 'combo' | 'discount' | 'notice';
}

export const dishes: Dish[] = [
  {
    id: '1',
    name: 'Chicken Biryani',
    category: 'non-veg',
    price: 120,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1752673508949-f4aeeaef75f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaXJ5YW5pJTIwcmljZSUyMGRpc2h8ZW58MXx8fHwxNzYyMDEzNTc0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Aromatic basmati rice cooked with tender chicken pieces and traditional spices',
    ingredients: ['Basmati Rice', 'Chicken', 'Onions', 'Yogurt', 'Spices'],
    isSpecial: true,
    isTopRated: true,
  },
  {
    id: '2',
    name: 'Paneer Butter Masala',
    category: 'veg',
    price: 90,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1627366422957-3efa9c6df0fc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYW5lZXIlMjBjdXJyeSUyMHZlZ2V0YXJpYW58ZW58MXx8fHwxNzYyMDEzNTc0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Soft paneer cubes in rich, creamy tomato gravy with butter',
    ingredients: ['Paneer', 'Tomatoes', 'Cream', 'Butter', 'Spices'],
    isTopRated: true,
  },
  {
    id: '3',
    name: 'Masala Dosa',
    category: 'veg',
    price: 60,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1708146464361-5c5ce4f9abb6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXNhbGElMjBkb3NhJTIwaW5kaWFufGVufDF8fHx8MTc2MjAxMzU3NXww&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Crispy rice crepe filled with spiced potato filling, served with chutney and sambar',
    ingredients: ['Rice', 'Urad Dal', 'Potatoes', 'Onions', 'Spices'],
    isSpecial: true,
    isTopRated: true,
  },
  {
    id: '4',
    name: 'Samosa',
    category: 'snacks',
    price: 20,
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1697155836252-d7f969108b5a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYW1vc2ElMjBzbmFja3xlbnwxfHx8fDE3NjE5MjkwODB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Deep-fried pastry filled with spiced potatoes and peas',
    ingredients: ['Flour', 'Potatoes', 'Peas', 'Spices'],
    isSpecial: true,
  },
  {
    id: '5',
    name: 'Masala Chai',
    category: 'beverages',
    price: 15,
    rating: 4.4,
    image: 'https://images.unsplash.com/photo-1754015002047-bb038a943094?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGFpJTIwdGVhJTIwYmV2ZXJhZ2V8ZW58MXx8fHwxNzYyMDEzNTc1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Traditional Indian tea brewed with aromatic spices and milk',
    ingredients: ['Tea Leaves', 'Milk', 'Ginger', 'Cardamom', 'Sugar'],
  },
  {
    id: '6',
    name: 'Chicken Tikka',
    category: 'non-veg',
    price: 150,
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1707448829764-9474458021ed?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGlja2VuJTIwdGlra2ElMjBpbmRpYW58ZW58MXx8fHwxNzYyMDEzNTc2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Succulent chicken pieces marinated in yogurt and spices, grilled to perfection',
    ingredients: ['Chicken', 'Yogurt', 'Tandoori Spices', 'Lemon'],
    isTopRated: true,
  },
  {
    id: '7',
    name: 'Veg Thali',
    category: 'veg',
    price: 110,
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1742281257687-092746ad6021?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2ZWclMjB0aGFsaSUyMGluZGlhbnxlbnwxfHx8fDE3NjIwMTM1NzZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Complete meal with dal, sabzi, roti, rice, curd, and pickle',
    ingredients: ['Dal', 'Vegetables', 'Roti', 'Rice', 'Curd'],
    isSpecial: true,
  },
  {
    id: '8',
    name: 'Vada Pav',
    category: 'snacks',
    price: 25,
    rating: 4.3,
    image: 'https://images.unsplash.com/photo-1750767396956-da1796f33ad1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2YWRhJTIwcGF2JTIwaW5kaWFufGVufDF8fHx8MTc2MjAxNDc1N3ww&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Mumbai street food - spiced potato fritter in soft bun',
    ingredients: ['Potatoes', 'Bread', 'Chickpea Flour', 'Spices'],
  },
  {
    id: '9',
    name: 'Cold Coffee',
    category: 'beverages',
    price: 40,
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1665658581674-c4b3cf6f230c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xkJTIwY29mZmVlJTIwYmV2ZXJhZ2V8ZW58MXx8fHwxNzYyMDE0NzU4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Chilled coffee with milk, ice cream, and whipped cream',
    ingredients: ['Coffee', 'Milk', 'Ice Cream', 'Sugar'],
  },
  {
    id: '10',
    name: 'Pav Bhaji',
    category: 'veg',
    price: 70,
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1590692436462-19f981d30d33?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXYlMjBiaGFqaSUyMGluZGlhbnxlbnwxfHx8fDE3NjE5MjQxNzF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    description: 'Mashed vegetable curry served with buttered bread rolls',
    ingredients: ['Mixed Vegetables', 'Pav', 'Butter', 'Spices'],
  },
];

export const reviews: Review[] = [
  {
    id: 'r1',
    dishId: '1',
    userName: 'Rahul Sharma',
    rating: 5,
    comment: 'Best biryani in the college! The chicken is so tender and flavorful.',
    date: '2025-10-28',
  },
  {
    id: 'r2',
    dishId: '1',
    userName: 'Priya Patel',
    rating: 4,
    comment: 'Really good taste, but sometimes the quantity could be more.',
    date: '2025-10-29',
  },
  {
    id: 'r3',
    dishId: '2',
    userName: 'Amit Kumar',
    rating: 5,
    comment: 'Creamy and delicious! Goes perfectly with naan.',
    date: '2025-10-30',
  },
  {
    id: 'r4',
    dishId: '3',
    userName: 'Sneha Reddy',
    rating: 5,
    comment: 'Crispy dosa with amazing potato filling. My favorite breakfast!',
    date: '2025-10-31',
  },
  {
    id: 'r5',
    dishId: '6',
    userName: 'Vikram Singh',
    rating: 5,
    comment: 'Absolutely delicious! The marinade is perfect.',
    date: '2025-11-01',
  },
];

export const offers: Offer[] = [
  {
    id: 'o1',
    title: 'Lunch Combo Offer',
    description: 'Get any veg thali + beverage for just ₹120 (Save ₹25)',
    validUntil: '2025-11-07',
    type: 'combo',
  },
  {
    id: 'o2',
    title: 'Student Special',
    description: '20% off on all snacks between 4 PM - 6 PM',
    validUntil: '2025-11-15',
    type: 'discount',
  },
  {
    id: 'o3',
    title: 'Weekend Biryani Fest',
    description: 'Special chicken biryani with raita and salad - ₹130 only on Saturdays',
    validUntil: '2025-11-30',
    type: 'combo',
  },
  {
    id: 'o4',
    title: 'Stall 3 Maintenance',
    description: 'Stall 3 will be closed on November 5th for maintenance work',
    validUntil: '2025-11-05',
    type: 'notice',
  },
  {
    id: 'o5',
    title: 'New Menu Item',
    description: 'Try our new Paneer Tikka Wrap - Special introductory price ₹80',
    validUntil: '2025-11-10',
    type: 'discount',
  },
];

export const getCurrentCrowdLevel = (): 'Low' | 'Medium' | 'High' => {
  const hour = new Date().getHours();
  if ((hour >= 12 && hour <= 14) || (hour >= 19 && hour <= 21)) {
    return 'High';
  } else if ((hour >= 9 && hour <= 11) || (hour >= 17 && hour <= 18)) {
    return 'Medium';
  }
  return 'Low';
};

export const getAverageRating = (): number => {
  const total = dishes.reduce((sum, dish) => sum + dish.rating, 0);
  return Number((total / dishes.length).toFixed(1));
};
