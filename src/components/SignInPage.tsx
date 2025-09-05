import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Label } from './ui/label';
import { 
  Brain, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  Sun, 
  Moon,
  Sparkles,
  Users,
  BookOpen,
  BarChart3,
  Target,
  Zap,
  ArrowRight,
  CheckCircle2,
  Microscope,
  Dna,
  Activity,
  Atom
} from 'lucide-react';

interface SignInPageProps {
  onSignIn: (user: any) => void;
  theme: string;
  onThemeToggle: () => void;
}

export default function SignInPage({ onSignIn, theme, onThemeToggle }: SignInPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [currentFeature, setCurrentFeature] = useState(0);

  // Rotating feature highlights
  const features = [
    {
      icon: Brain,
      title: "AI-Powered Learning",
      description: "Adaptive spaced repetition optimizes your study schedule for maximum retention",
      color: "from-blue-500 to-blue-600"
    },
    {
      icon: Activity,
      title: "Interactive Videos",
      description: "Engage with content through attention checks and real-time feedback",
      color: "from-purple-500 to-purple-600"
    },
    {
      icon: BarChart3,
      title: "Progress Analytics",
      description: "Track your mastery with detailed insights and performance metrics",
      color: "from-green-500 to-green-600"
    },
    {
      icon: Target,
      title: "Mastery-Based Learning",
      description: "Achieve 80%+ retention rates through scientifically-proven methods",
      color: "from-orange-500 to-orange-600"
    }
  ];

  // Auto-rotate features
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentFeature((prev) => (prev + 1) % features.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate authentication
    setTimeout(() => {
      const user = {
        name: email.split('@')[0] || 'Student',
        email: email,
        avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${email}`,
        joinedDate: new Date().toISOString(),
        studyStreak: 0,
        totalPoints: 0
      };
      onSignIn(user);
      setIsLoading(false);
    }, 1500);
  };

  const handleDemoLogin = () => {
    setIsLoading(true);
    setTimeout(() => {
      const demoUser = {
        name: 'Demo Student',
        email: 'demo@bioquest.edu',
        avatar: 'https://api.dicebear.com/7.x/initials/svg?seed=Demo',
        joinedDate: new Date().toISOString(),
        studyStreak: 7,
        totalPoints: 1250
      };
      onSignIn(demoUser);
      setIsLoading(false);
    }, 1000);
  };

  const currentFeatureData = features[currentFeature];
  const CurrentIcon = currentFeatureData.icon;

  return (
    <div className="min-h-screen neural-background relative overflow-hidden">
      {/* Enhanced Background Animations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Animated Neural Network */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.08] dark:opacity-[0.15]" preserveAspectRatio="none">
          <defs>
            <linearGradient id="neuralGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{stopColor: '#3b82f6', stopOpacity: 0.6}} />
              <stop offset="50%" style={{stopColor: '#8b5cf6', stopOpacity: 0.4}} />
              <stop offset="100%" style={{stopColor: '#06b6d4', stopOpacity: 0.6}} />
            </linearGradient>
            <linearGradient id="neuralGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" style={{stopColor: '#f59e0b', stopOpacity: 0.5}} />
              <stop offset="50%" style={{stopColor: '#ef4444', stopOpacity: 0.3}} />
              <stop offset="100%" style={{stopColor: '#8b5cf6', stopOpacity: 0.5}} />
            </linearGradient>
          </defs>
          
          {/* Animated neural pathways */}
          <g className="animate-synapse">
            <path d="M0,100 Q200,50 400,100 T800,100 Q1000,150 1200,100" stroke="url(#neuralGrad1)" strokeWidth="2" fill="none" opacity="0.6" />
            <path d="M0,300 Q150,250 300,300 T600,300 Q750,350 900,300" stroke="url(#neuralGrad2)" strokeWidth="1.5" fill="none" opacity="0.4" />
            <path d="M0,500 Q300,450 600,500 T1200,500" stroke="url(#neuralGrad1)" strokeWidth="1" fill="none" opacity="0.3" />
          </g>
          
          {/* Neural nodes */}
          <g>
            <circle cx="200" cy="100" r="4" fill="#3b82f6" opacity="0.8" className="animate-pulse" />
            <circle cx="600" cy="100" r="3" fill="#8b5cf6" opacity="0.6" className="animate-pulse" style={{animationDelay: '0.5s'}} />
            <circle cx="300" cy="300" r="5" fill="#06b6d4" opacity="0.7" className="animate-pulse" style={{animationDelay: '1s'}} />
            <circle cx="600" cy="500" r="3" fill="#f59e0b" opacity="0.5" className="animate-pulse" style={{animationDelay: '1.5s'}} />
          </g>
        </svg>

        {/* Floating particles */}
        <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-blue-500/30 rounded-full animate-float" style={{animationDelay: '0s'}} />
        <div className="absolute top-3/4 right-1/4 w-2 h-2 bg-purple-500/40 rounded-full animate-float" style={{animationDelay: '1s'}} />
        <div className="absolute top-1/2 left-3/4 w-4 h-4 bg-cyan-500/25 rounded-full animate-float" style={{animationDelay: '2s'}} />
        <div className="absolute bottom-1/4 left-1/2 w-2.5 h-2.5 bg-orange-500/35 rounded-full animate-float" style={{animationDelay: '1.5s'}} />
        <div className="absolute top-1/6 right-1/3 w-1.5 h-1.5 bg-green-500/30 rounded-full animate-float" style={{animationDelay: '3s'}} />
        
        {/* Glowing orbs */}
        <div className="absolute top-1/3 left-1/6 w-20 h-20 bg-blue-500/10 rounded-full blur-xl animate-pulse" />
        <div className="absolute bottom-1/3 right-1/6 w-32 h-32 bg-purple-500/8 rounded-full blur-2xl animate-pulse" style={{animationDelay: '2s'}} />
      </div>

      {/* Theme Toggle */}
      <Button
        variant="ghost"
        size="sm"
        onClick={onThemeToggle}
        className="absolute top-6 right-6 z-50 glass-effect"
      >
        {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
      </Button>

      {/* Main Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center p-6">
        <div className="w-full max-w-6xl grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Side - Hero & Animation */}
          <div className="space-y-8 text-center lg:text-left">
            {/* Logo & Brand */}
            <div className="space-y-6">
              <div className="flex items-center justify-center lg:justify-start space-x-4">
                <div className="relative">
                  <div className="p-4 bg-gradient-to-br from-blue-500 to-blue-600 rounded-3xl shadow-xl animate-neural-pulse">
                    <Brain className="w-10 h-10 text-white" />
                  </div>
                  <div className="absolute -top-1 -right-1 w-5 h-5 bg-blue-400 rounded-full animate-pulse" />
                  <div className="absolute -bottom-1 -left-1 w-3 h-3 bg-purple-400 rounded-full animate-pulse" style={{animationDelay: '0.5s'}} />
                </div>
                <div>
                  <h1 className="text-4xl lg:text-5xl font-bold gradient-text">BioQuest</h1>
                  <p className="text-lg text-muted-foreground">Revolutionary Biology Learning</p>
                </div>
              </div>

              {/* Animated Feature Showcase */}
              <div className="relative">
                <Card className="glass-effect border-0 shadow-2xl overflow-hidden">
                  <CardContent className="p-8">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className={`p-3 bg-gradient-to-br ${currentFeatureData.color} rounded-xl shadow-lg animate-scale-in`}>
                        <CurrentIcon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-foreground">{currentFeatureData.title}</h3>
                        <p className="text-muted-foreground">{currentFeatureData.description}</p>
                      </div>
                    </div>
                    
                    {/* Feature indicators */}
                    <div className="flex justify-center space-x-2 mt-6">
                      {features.map((_, index) => (
                        <div
                          key={index}
                          className={`w-2 h-2 rounded-full transition-all duration-300 ${
                            index === currentFeature ? 'bg-blue-500 w-8' : 'bg-gray-300 dark:bg-gray-600'
                          }`}
                        />
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Stats Preview */}
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 glass-effect rounded-xl">
                  <div className="flex items-center justify-center mb-2">
                    <Users className="w-5 h-5 text-blue-500" />
                  </div>
                  <p className="text-2xl font-bold text-foreground">10K+</p>
                  <p className="text-xs text-muted-foreground">Active Learners</p>
                </div>
                <div className="text-center p-4 glass-effect rounded-xl">
                  <div className="flex items-center justify-center mb-2">
                    <CheckCircle2 className="w-5 h-5 text-green-500" />
                  </div>
                  <p className="text-2xl font-bold text-foreground">85%</p>
                  <p className="text-xs text-muted-foreground">Success Rate</p>
                </div>
                <div className="text-center p-4 glass-effect rounded-xl">
                  <div className="flex items-center justify-center mb-2">
                    <Atom className="w-5 h-5 text-purple-500" />
                  </div>
                  <p className="text-2xl font-bold text-foreground">50+</p>
                  <p className="text-xs text-muted-foreground">Concepts</p>
                </div>
              </div>
            </div>

            {/* Key Benefits - Condensed */}
            <div className="space-y-3">
              <h2 className="text-2xl font-semibold text-foreground">Transform Your Biology Learning</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex items-center space-x-3 p-3 glass-effect rounded-lg">
                  <Zap className="w-5 h-5 text-blue-500" />
                  <span className="text-sm font-medium">AI-Powered Spaced Repetition</span>
                </div>
                <div className="flex items-center space-x-3 p-3 glass-effect rounded-lg">
                  <Activity className="w-5 h-5 text-green-500" />
                  <span className="text-sm font-medium">Interactive Video Learning</span>
                </div>
                <div className="flex items-center space-x-3 p-3 glass-effect rounded-lg">
                  <BarChart3 className="w-5 h-5 text-purple-500" />
                  <span className="text-sm font-medium">Real-Time Progress Tracking</span>
                </div>
                <div className="flex items-center space-x-3 p-3 glass-effect rounded-lg">
                  <Target className="w-5 h-5 text-orange-500" />
                  <span className="text-sm font-medium">80%+ Retention Guarantee</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Sign In */}
          <div className="w-full max-w-md mx-auto space-y-6">
            {/* Sign In Form */}
            <Card className="glass-effect border-0 shadow-2xl animate-slide-up">
              <CardHeader className="space-y-2 text-center">
                <CardTitle className="text-2xl text-foreground">Welcome Back</CardTitle>
                <p className="text-muted-foreground">
                  Sign in to continue your learning journey
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                      <Input
                        id="email"
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="pl-10 h-12 glass-effect"
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="pl-10 pr-12 h-12 glass-effect"
                        required
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        className="absolute right-1 top-1 h-10 w-10"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </Button>
                    </div>
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full h-12 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg transition-all duration-200" 
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <div className="flex items-center space-x-2">
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Signing in...</span>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-2">
                        <span>Sign In</span>
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    )}
                  </Button>
                </form>

                <div className="relative">
                  <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-300 dark:border-gray-600" />
                  </div>
                  <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-card px-3 text-muted-foreground">Or</span>
                  </div>
                </div>

                <Button 
                  type="button"
                  variant="outline" 
                  className="w-full h-12 glass-effect hover:bg-blue-50 dark:hover:bg-blue-950/20" 
                  onClick={handleDemoLogin}
                  disabled={isLoading}
                >
                  <Sparkles className="w-5 h-5 mr-2" />
                  Try Demo Account
                </Button>

                <p className="text-xs text-center text-muted-foreground">
                  New to BioQuest? Contact your instructor for access.
                </p>
              </CardContent>
            </Card>

            {/* Quick Features */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-4 glass-effect rounded-lg text-center">
                <Microscope className="w-6 h-6 text-blue-500 mx-auto mb-2" />
                <h4 className="text-sm font-medium">Interactive Labs</h4>
                <p className="text-xs text-muted-foreground">Virtual experiments</p>
              </div>
              <div className="p-4 glass-effect rounded-lg text-center">
                <Dna className="w-6 h-6 text-green-500 mx-auto mb-2" />
                <h4 className="text-sm font-medium">3D Models</h4>
                <p className="text-xs text-muted-foreground">Molecular visualization</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}