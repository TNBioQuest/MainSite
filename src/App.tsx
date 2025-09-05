import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import SignInPage from './components/SignInPage';
import DiagnosticTest from './components/DiagnosticTest';
import KnowledgeMap from './components/KnowledgeMap';
import PracticePage from './components/PracticePage';
import ProgressDashboard from './components/ProgressDashboard';
import ReviewSchedule from './components/ReviewSchedule';
import Navigation from './components/Navigation';
import { Button } from './components/ui/button';
import { LogOut } from 'lucide-react';

// Component to conditionally show navigation
function AppContent({ currentUser, onSignOut, theme, onThemeToggle }) {
  const location = useLocation();
  
  // Hide navigation for specific practice sessions (when conceptId is present)
  const isFullPracticeMode = location.pathname.match(/^\/practice\/[^\/]+$/);
  
  return (
    <div className="min-h-screen neural-background transition-colors duration-300">
      {!isFullPracticeMode && (
        <Navigation 
          currentUser={currentUser} 
          onSignOut={onSignOut} 
          theme={theme}
          onThemeToggle={onThemeToggle}
        />
      )}
      <main className={`${!isFullPracticeMode ? 'pt-16' : ''} animate-fade-in`}>
        <Routes>
          <Route path="/" element={<Navigate to="/knowledge-map" replace />} />
          <Route path="/diagnostic" element={<DiagnosticTest />} />
          <Route path="/knowledge-map" element={<KnowledgeMap currentUser={currentUser} onSignOut={onSignOut} />} />
          <Route path="/practice/:conceptId?" element={<PracticePage />} />
          <Route path="/progress" element={<ProgressDashboard />} />
          <Route path="/schedule" element={<ReviewSchedule />} />
        </Routes>
      </main>

      {/* Floating Quick Sign Out Button - Alternative Access */}
      {!isFullPracticeMode && (
        <div className="fixed bottom-6 right-6 z-30">
          <div className="group">
            <Button
              onClick={onSignOut}
              size="sm"
              variant="outline"
              className="hidden sm:flex items-center space-x-2 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm border-gray-200/50 dark:border-gray-700/50 hover:bg-red-50 dark:hover:bg-red-950/20 hover:border-red-300 dark:hover:border-red-700 hover:text-red-600 dark:hover:text-red-400 shadow-lg transition-all duration-200 opacity-60 hover:opacity-100"
              title="Quick Sign Out"
            >
              <LogOut className="w-4 h-4" />
              <span className="text-xs">Sign Out</span>
            </Button>
            
            {/* Mobile version - icon only */}
            <Button
              onClick={onSignOut}
              size="sm"
              variant="outline"
              className="sm:hidden w-10 h-10 p-0 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm border-gray-200/50 dark:border-gray-700/50 hover:bg-red-50 dark:hover:bg-red-950/20 hover:border-red-300 dark:hover:border-red-700 hover:text-red-600 dark:hover:text-red-400 shadow-lg transition-all duration-200 opacity-60 hover:opacity-100 rounded-full"
              title="Quick Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}

      {/* Background Neural Network Elements - Only show when not in full practice mode */}
      {!isFullPracticeMode && (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
          {/* Floating neural connections */}
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-blue-500/20 rounded-full animate-float" style={{animationDelay: '0s'}} />
          <div className="absolute top-3/4 right-1/4 w-1.5 h-1.5 bg-blue-400/30 rounded-full animate-float" style={{animationDelay: '1s'}} />
          <div className="absolute top-1/2 left-3/4 w-2.5 h-2.5 bg-blue-600/15 rounded-full animate-float" style={{animationDelay: '2s'}} />
          <div className="absolute bottom-1/4 left-1/2 w-1 h-1 bg-blue-500/25 rounded-full animate-float" style={{animationDelay: '1.5s'}} />
          
          {/* Subtle neural pathways */}
          <svg className="absolute inset-0 w-full h-full opacity-[0.03] dark:opacity-[0.08]" preserveAspectRatio="none">
            <defs>
              <pattern id="neural-pattern" x="0" y="0" width="200" height="200" patternUnits="userSpaceOnUse">
                <path d="M20,20 Q100,60 180,20 T340,20" stroke="currentColor" strokeWidth="1" fill="none" className="text-blue-500" />
                <path d="M20,100 Q100,140 180,100 T340,100" stroke="currentColor" strokeWidth="1" fill="none" className="text-blue-600" />
                <path d="M20,180 Q100,220 180,180 T340,180" stroke="currentColor" strokeWidth="1" fill="none" className="text-blue-400" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#neural-pattern)" />
          </svg>
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [theme, setTheme] = useState('light');

  const handleSignIn = (user) => {
    setIsAuthenticated(true);
    setCurrentUser(user);
    // Persist authentication state
    localStorage.setItem('bioquest_auth', 'true');
    localStorage.setItem('bioquest_user', JSON.stringify(user));
  };

  const handleSignOut = () => {
    const confirmSignOut = window.confirm('Are you sure you want to sign out? Any unsaved progress may be lost.');
    if (confirmSignOut) {
      setIsAuthenticated(false);
      setCurrentUser(null);
      // Clear authentication state
      localStorage.removeItem('bioquest_auth');
      localStorage.removeItem('bioquest_user');
    }
  };

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('bioquest_theme', newTheme);
    
    // Apply theme to document
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  // Check for existing authentication and theme on app load
  useEffect(() => {
    const checkAuth = () => {
      const isAuth = localStorage.getItem('bioquest_auth');
      const userData = localStorage.getItem('bioquest_user');
      const savedTheme = localStorage.getItem('bioquest_theme') || 'light';
      
      // Set theme
      setTheme(savedTheme);
      if (savedTheme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
      
      if (isAuth === 'true' && userData) {
        try {
          const user = JSON.parse(userData);
          setIsAuthenticated(true);
          setCurrentUser(user);
        } catch (error) {
          console.error('Error parsing user data:', error);
          // Clear corrupted data
          localStorage.removeItem('bioquest_auth');
          localStorage.removeItem('bioquest_user');
        }
      }
      setIsLoading(false);
    };

    // Simulate loading with persistence check
    const timer = setTimeout(checkAuth, 800);
    return () => clearTimeout(timer);
  }, []);

  // Loading screen
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center transition-colors duration-300">
        <div className="text-center space-y-4">
          <div className="relative">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl shadow-lg flex items-center justify-center animate-neural-pulse">
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
              </svg>
            </div>
            <div className="absolute -top-1 -right-1 w-4 h-4 bg-blue-400 rounded-full animate-pulse" />
          </div>
          <div>
            <h2 className="text-xl font-bold gradient-text">BioQuest</h2>
            <p className="text-sm text-muted-foreground">Initializing neural pathways...</p>
          </div>
          <div className="flex space-x-1 justify-center">
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{animationDelay: '0s'}} />
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{animationDelay: '0.1s'}} />
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-bounce" style={{animationDelay: '0.2s'}} />
          </div>
        </div>
      </div>
    );
  }

  // Always show sign-in page first, regardless of authentication state
  if (!isAuthenticated) {
    return <SignInPage onSignIn={handleSignIn} theme={theme} onThemeToggle={toggleTheme} />;
  }

  return (
    <Router>
      <AppContent 
        currentUser={currentUser}
        onSignOut={handleSignOut}
        theme={theme}
        onThemeToggle={toggleTheme}
      />
    </Router>
  );
}