import { Utensils, LogOut } from 'lucide-react';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  isLoggedIn?: boolean;
  userName?: string;
  userGender?: 'male' | 'female';
  onLogout?: () => void;
}

export function Header({ currentPage, onNavigate, isLoggedIn = false, userName, userGender, onLogout }: HeaderProps) {
  const navItems = ['home', 'menu', 'offers', 'feedback', 'profile'];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/60">
      <div className="container flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => onNavigate('home')}>
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
            <Utensils className="h-6 w-6 text-white" />
          </div>
          <span className="font-semibold">MITE Food Court</span>
        </div>

        <nav className="hidden md:flex items-center gap-2">
          {navItems.map((item) => (
            <Button
              key={item}
              variant={currentPage === item ? 'default' : 'ghost'}
              onClick={() => onNavigate(item)}
              className="capitalize"
            >
              {item}
            </Button>
          ))}
          
          {isLoggedIn && (
            <>
              <div className="flex items-center gap-2 ml-2 pl-2 border-l">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${userName || 'user'}&gender=${userGender || 'male'}`} />
                  <AvatarFallback>{userName?.charAt(0) || 'U'}</AvatarFallback>
                </Avatar>
                <span className="hidden lg:inline">{userName}</span>
              </div>
              <Button variant="ghost" size="sm" onClick={onLogout}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </>
          )}
        </nav>

        <div className="md:hidden">
          <Button
            variant="outline"
            size="icon"
            onClick={() => {
              const dropdown = document.getElementById('mobile-menu');
              if (dropdown) {
                dropdown.classList.toggle('hidden');
              }
            }}
          >
            <svg
              className="h-6 w-6"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </Button>
        </div>
      </div>

      <div id="mobile-menu" className="hidden md:hidden border-t">
        <nav className="container flex flex-col gap-2 p-4">
          {navItems.map((item) => (
            <Button
              key={item}
              variant={currentPage === item ? 'default' : 'ghost'}
              onClick={() => {
                onNavigate(item);
                document.getElementById('mobile-menu')?.classList.add('hidden');
              }}
              className="capitalize justify-start"
            >
              {item}
            </Button>
          ))}
          
          {isLoggedIn && (
            <Button
              variant="ghost"
              onClick={() => {
                onLogout?.();
                document.getElementById('mobile-menu')?.classList.add('hidden');
              }}
              className="justify-start mt-2 border-t pt-4"
            >
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          )}
        </nav>
      </div>
    </header>
  );
}
