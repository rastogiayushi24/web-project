import { useState } from 'react';
import { Star } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { toast } from 'sonner@2.0.3';
import { dishes } from '../data/mockData';

export function FeedbackPage() {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [name, setName] = useState('');
  const [selectedDish, setSelectedDish] = useState('');
  const [comment, setComment] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name || !selectedDish || rating === 0) {
      toast.error('Please fill in all required fields');
      return;
    }

    toast.success('Thanks for your feedback! 🎉', {
      description: 'Your review helps us improve our service.',
    });

    setName('');
    setSelectedDish('');
    setRating(0);
    setComment('');
  };

  return (
    <div className="container px-4 py-12">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8 text-center">
          <h1 className="mb-2">Share Your Feedback</h1>
          <p className="text-muted-foreground">
            Your opinion matters! Help us serve you better by sharing your experience.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Rate Your Experience</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="name">Your Name *</Label>
                <Input
                  id="name"
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="mt-2"
                  required
                />
              </div>

              <div>
                <Label htmlFor="dish">Select Dish *</Label>
                <Select value={selectedDish} onValueChange={setSelectedDish}>
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder="Choose a dish" />
                  </SelectTrigger>
                  <SelectContent>
                    {dishes.map((dish) => (
                      <SelectItem key={dish.id} value={dish.id}>
                        {dish.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Rating *</Label>
                <div className="flex gap-2 mt-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHoveredRating(star)}
                      onMouseLeave={() => setHoveredRating(0)}
                      className="transition-transform hover:scale-110"
                    >
                      <Star
                        className={`h-8 w-8 ${
                          star <= (hoveredRating || rating)
                            ? 'fill-yellow-400 stroke-yellow-400'
                            : 'stroke-gray-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>
                {rating > 0 && (
                  <p className="mt-2 text-muted-foreground">
                    You rated: {rating} {rating === 1 ? 'star' : 'stars'}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="comment">Your Comments</Label>
                <Textarea
                  id="comment"
                  placeholder="Tell us about your experience..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="mt-2 min-h-32"
                />
              </div>

              <Button type="submit" size="lg" className="w-full">
                Submit Feedback
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card className="mt-8 bg-accent">
          <CardContent className="p-6">
            <h3 className="mb-2">Why Your Feedback Matters</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li>• Helps us improve food quality and service</li>
              <li>• Guides other students in choosing dishes</li>
              <li>• Influences our menu planning</li>
              <li>• Makes the food court better for everyone</li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
