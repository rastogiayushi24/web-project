import { useState } from 'react';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { MenuPage } from './components/MenuPage';
import { DishDetails } from './components/DishDetails';
import { OffersPage } from './components/OffersPage';
import { FeedbackPage } from './components/FeedbackPage';
import { ProfilePage } from './components/ProfilePage';
import { LoginPage } from './components/LoginPage';
import { Toaster } from './components/ui/sonner';
import { toast } from 'sonner@2.0.3';

type Page = 'home' | 'menu' | 'offers' | 'feedback' | 'profile' | 'dish-details';

interface User {
  name: string;
  email: string;
  rollNumber: string;
  gender: 'male' | 'female';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedDishId, setSelectedDishId] = useState<string | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [showLogin, setShowLogin] = useState(false);

  const handleNavigate = (page: string) => {
    if (page === 'profile' && !user) {
      setShowLogin(true);
      return;
    }
    
    setCurrentPage(page as Page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleViewDetails = (dishId: string) => {
    setSelectedDishId(dishId);
    setCurrentPage('dish-details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    setCurrentPage('menu');
    setSelectedDishId(null);
  };

  const handleLogin = (userData: User) => {
    setUser(userData);
    setShowLogin(false);
    setCurrentPage('profile');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('home');
    toast.success('Logged out successfully');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (showLogin) {
    return (
      <>
        <LoginPage onLogin={handleLogin} />
        <Toaster />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header 
        currentPage={currentPage} 
        onNavigate={handleNavigate}
        isLoggedIn={!!user}
        userName={user?.name}
        userGender={user?.gender}
        onLogout={handleLogout}
      />
      
      <main>
        {currentPage === 'home' && <HomePage onViewDetails={handleViewDetails} />}
        {currentPage === 'menu' && <MenuPage onViewDetails={handleViewDetails} />}
        {currentPage === 'dish-details' && selectedDishId && (
          <DishDetails dishId={selectedDishId} onBack={handleBack} />
        )}
        {currentPage === 'offers' && <OffersPage />}
        {currentPage === 'feedback' && <FeedbackPage />}
        {currentPage === 'profile' && user && <ProfilePage user={user} />}
      </main>
      
      <Toaster />
    </div>
  );
}
