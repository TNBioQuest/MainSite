import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { 
  Brain, 
  Map, 
  BarChart3, 
  Calendar, 
  Microscope, 
  Sun, 
  Moon,
  LogOut,
  User,
  Settings,
  HelpCircle
} from 'lucide-react';

interface NavigationProps {
  currentUser: {
    name: string;
    email: string;
    avatar?: string;
    studyStreak?: number;
    totalPoints?: number;
  };
  onSignOut: () => void;
  theme: string;
  onThemeToggle: () => void;
}

export default function Navigation({ currentUser, onSignOut, theme, onThemeToggle }: NavigationProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navItems = [
    {
      path: '/knowledge-map',
      label: 'Knowledge Map',
      icon: Map,
      description: 'Visual learning overview'
    },
    {
      path: '/practice',
      label: 'Practice',
      icon: Brain,
      description: 'Interactive learning sessions'
    },
    {
      path: '/progress',
      label: 'Progress',
      icon: BarChart3,
      description: 'Analytics and insights'
    },
    {
      path: '/schedule',
      label: 'Schedule',
      icon: Calendar,
      description: 'Review calendar'
    }
  ];

  const isActive = (path: string) => {
    if (path === '/practice') {
      return location.pathname.startsWith('/practice');
    }
    return location.pathname === path;
  };

  const getUserInitials = (name: string) => {
    return name.split(' ').map(word => word[0]).join('').toUpperCase().slice(0, 2);
  };

  const handleSignOut = () => {
    onSignOut();
    setIsMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-background/95 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="relative">
              <div className="p-2 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg">
                <Brain className="w-6 h-6 text-white" />
              </div>
              <div className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-blue-400 rounded-full animate-pulse" />
            </div>
            <div>
              <h1 className="text-xl font-bold gradient-text">BioQuest</h1>
              <p className="text-xs text-muted-foreground hidden sm:block">
                Revolutionary Biology Learning
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.path);
              
              return (
                <Button
                  key={item.path}
                  variant={active ? "default" : "ghost"}
                  size="sm"
                  onClick={() => navigate(item.path)}
                  className={`flex items-center space-x-2 transition-all ${
                    active 
                      ? 'bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600' 
                      : 'hover:bg-gray-100 dark:hover:bg-gray-800'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </Button>
              );
            })}
          </div>

          {/* Right Side - User Menu & Theme Toggle */}
          <div className="flex items-center space-x-3">
            {/* Study Stats */}
            <div className="hidden lg:flex items-center space-x-3">
              {currentUser.studyStreak > 0 && (
                <Badge variant="outline" className="flex items-center space-x-1">
                  <span>🔥</span>
                  <span>{currentUser.studyStreak} day streak</span>
                </Badge>
              )}
              {currentUser.totalPoints > 0 && (
                <Badge variant="outline" className="flex items-center space-x-1">
                  <span>⭐</span>
                  <span>{currentUser.totalPoints} points</span>
                </Badge>
              )}
            </div>

            {/* Prominent Sign Out Button - Desktop */}
            <Button
              onClick={handleSignOut}
              variant="outline"
              size="sm"
              className="hidden md:flex items-center space-x-2 hover:bg-red-50 dark:hover:bg-red-950/20 hover:border-red-300 dark:hover:border-red-700 hover:text-red-600 dark:hover:text-red-400 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </Button>

            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="sm"
              onClick={onThemeToggle}
              className="w-9 h-9 p-0"
            >
              {theme === 'light' ? (
                <Moon className="w-4 h-4" />
              ) : (
                <Sun className="w-4 h-4" />
              )}
            </Button>

            {/* User Menu */}
            <DropdownMenu open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-9 w-9 rounded-full">
                  <Avatar className="h-9 w-9">
                    <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
                    <AvatarFallback className="bg-blue-100 text-blue-600 dark:bg-blue-950 dark:text-blue-400">
                      {getUserInitials(currentUser.name)}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">{currentUser.name}</p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {currentUser.email}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                
                {/* Mobile Navigation Items */}
                <div className="md:hidden">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <DropdownMenuItem
                        key={item.path}
                        onClick={() => {
                          navigate(item.path);
                          setIsMenuOpen(false);
                        }}
                        className={isActive(item.path) ? 'bg-blue-50 dark:bg-blue-950/30' : ''}
                      >
                        <Icon className="mr-2 h-4 w-4" />
                        <span>{item.label}</span>
                      </DropdownMenuItem>
                    );
                  })}
                  <DropdownMenuSeparator />
                </div>

                {/* Study Stats for Mobile */}
                <div className="lg:hidden">
                  {(currentUser.studyStreak > 0 || currentUser.totalPoints > 0) && (
                    <>
                      <DropdownMenuLabel className="text-xs font-normal text-muted-foreground">
                        Your Stats
                      </DropdownMenuLabel>
                      {currentUser.studyStreak > 0 && (
                        <DropdownMenuItem disabled>
                          <span className="mr-2">🔥</span>
                          <span>{currentUser.studyStreak} day streak</span>
                        </DropdownMenuItem>
                      )}
                      {currentUser.totalPoints > 0 && (
                        <DropdownMenuItem disabled>
                          <span className="mr-2">⭐</span>
                          <span>{currentUser.totalPoints} points</span>
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuSeparator />
                    </>
                  )}
                </div>

                {/* Quick Sign Out for Mobile */}
                <div className="md:hidden">
                  <DropdownMenuItem 
                    onClick={handleSignOut}
                    className="text-red-600 dark:text-red-400 focus:text-red-600 dark:focus:text-red-400 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-md mx-2 mb-2"
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    <span className="font-medium">Sign Out</span>
                  </DropdownMenuItem>
                </div>

                {/* User Options */}
                <DropdownMenuItem onClick={() => setIsMenuOpen(false)}>
                  <User className="mr-2 h-4 w-4" />
                  <span>Profile</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setIsMenuOpen(false)}>
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Settings</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setIsMenuOpen(false)}>
                  <HelpCircle className="mr-2 h-4 w-4" />
                  <span>Help & Support</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem 
                  onClick={handleSignOut}
                  className="text-red-600 dark:text-red-400 focus:text-red-600 dark:focus:text-red-400"
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Sign out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </nav>
  );
}