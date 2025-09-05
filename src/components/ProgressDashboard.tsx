import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Button } from './ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  TrendingUp, 
  Target, 
  Clock, 
  Award,
  FlaskConical,
  Microscope,
  Dna,
  TreePine,
  Calendar,
  Zap
} from 'lucide-react';

const unitData = [
  {
    id: 'biochemistry',
    name: 'Biochemistry',
    icon: FlaskConical,
    progress: 75,
    mastered: 3,
    learning: 1,
    total: 4,
    lastActivity: '2 hours ago',
    streak: 5
  },
  {
    id: 'cells',
    name: 'Cells',
    icon: Microscope,
    progress: 60,
    mastered: 2,
    learning: 2,
    total: 4,
    lastActivity: '1 day ago',
    streak: 3
  },
  {
    id: 'genetics',
    name: 'Genetics',
    icon: Dna,
    progress: 45,
    mastered: 1,
    learning: 2,
    total: 4,
    lastActivity: '3 days ago',
    streak: 1
  },
  {
    id: 'structures',
    name: 'Plant & Animal Structures',
    icon: TreePine,
    progress: 85,
    mastered: 3,
    learning: 1,
    total: 4,
    lastActivity: '4 hours ago',
    streak: 7
  }
];

const weeklyData = [
  { day: 'Mon', concepts: 3, time: 45 },
  { day: 'Tue', concepts: 2, time: 30 },
  { day: 'Wed', concepts: 4, time: 60 },
  { day: 'Thu', concepts: 1, time: 20 },
  { day: 'Fri', concepts: 3, time: 40 },
  { day: 'Sat', concepts: 5, time: 75 },
  { day: 'Sun', concepts: 2, time: 35 }
];

const achievements = [
  {
    id: 'streak7',
    name: 'Week Warrior',
    description: '7-day learning streak',
    earned: true,
    icon: '🔥',
    date: 'Yesterday'
  },
  {
    id: 'photosynthesis',
    name: 'Photosynthesis Master',
    description: 'Perfect score on photosynthesis',
    earned: true,
    icon: '🌱',
    date: '3 days ago'
  },
  {
    id: 'biochem',
    name: 'Chemistry Champion',
    description: '75% progress in Biochemistry',
    earned: true,
    icon: '⚗️',
    date: '1 week ago'
  },
  {
    id: 'reviewer',
    name: 'Consistent Reviewer',
    description: 'Review 10 concepts',
    earned: false,
    icon: '📚',
    progress: 7
  }
];

// Spinning Synapse Component - Updated to blue
const SpinningSynapse = ({ masteryLevel, size = 160, index = 0 }) => {
  // Calculate synapse properties based on mastery level
  const synapseCount = Math.max(3, Math.floor(masteryLevel / 20) + 2); // 3-7 synapses
  const thickness = Math.max(1, masteryLevel / 25); // 1-4px thickness
  const opacity = Math.max(0.3, masteryLevel / 100); // 0.3-1 opacity
  const animationSpeed = Math.max(10, 25 - (masteryLevel / 5)); // Faster for higher mastery
  
  const synapses = Array.from({ length: synapseCount }, (_, i) => {
    const angle = (360 / synapseCount) * i;
    const delay = (animationSpeed / synapseCount) * i;
    return { angle, delay };
  });

  return (
    <div className="absolute inset-0 pointer-events-none">
      <div 
        className="relative w-full h-full"
        style={{ 
          animation: `spin ${animationSpeed}s linear infinite`,
          animationDelay: `${index * 0.5}s`
        }}
      >
        {synapses.map((synapse, i) => (
          <div
            key={i}
            className="absolute"
            style={{
              top: '50%',
              left: '50%',
              transform: `translate(-50%, -50%) rotate(${synapse.angle}deg)`,
              animationDelay: `${synapse.delay}s`
            }}
          >
            {/* Synapse body - Updated to blue */}
            <div
              className="absolute bg-blue-500 rounded-full"
              style={{
                width: `${size * 0.35}px`,
                height: `${thickness}px`,
                top: `${-size * 0.4}px`,
                left: `${-size * 0.175}px`,
                opacity: opacity,
                animation: `pulse ${animationSpeed * 0.8}s ease-in-out infinite alternate`,
                animationDelay: `${synapse.delay}s`
              }}
            />
            
            {/* Synapse terminals - Updated to blue */}
            <div
              className="absolute bg-blue-400 rounded-full animate-pulse"
              style={{
                width: `${Math.max(3, thickness * 1.5)}px`,
                height: `${Math.max(3, thickness * 1.5)}px`,
                top: `${-size * 0.4 - thickness/2}px`,
                left: `${-size * 0.175 - thickness/2}px`,
                opacity: opacity + 0.2,
                animationDelay: `${synapse.delay + 0.2}s`
              }}
            />
            <div
              className="absolute bg-blue-400 rounded-full animate-pulse"
              style={{
                width: `${Math.max(3, thickness * 1.5)}px`,
                height: `${Math.max(3, thickness * 1.5)}px`,
                top: `${-size * 0.4 - thickness/2}px`,
                right: `${-size * 0.175 - thickness/2}px`,
                opacity: opacity + 0.2,
                animationDelay: `${synapse.delay + 0.4}s`
              }}
            />
          </div>
        ))}
      </div>
      
      {/* Central neural glow - Updated to blue */}
      <div 
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
        style={{
          width: `${Math.max(8, masteryLevel / 8)}px`,
          height: `${Math.max(8, masteryLevel / 8)}px`,
          background: `radial-gradient(circle, rgba(59, 130, 246, ${opacity}) 0%, transparent 70%)`,
          borderRadius: '50%',
          animation: `pulse ${animationSpeed * 1.2}s ease-in-out infinite alternate`
        }}
      />
    </div>
  );
};

const ProgressRing = ({ progress, size = 120 }) => {
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#e5e7eb"
          strokeWidth="8"
          fill="none"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#3b82f6" // Updated to blue
          strokeWidth="8"
          fill="none"
          strokeDasharray={strokeDasharray}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-2xl font-bold text-foreground">{progress}%</span>
      </div>
    </div>
  );
};

export default function ProgressDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState('week');
  
  const overallProgress = Math.round(unitData.reduce((sum, unit) => sum + unit.progress, 0) / unitData.length);
  const totalMastered = unitData.reduce((sum, unit) => sum + unit.mastered, 0);
  const totalConcepts = unitData.reduce((sum, unit) => sum + unit.total, 0);
  const currentStreak = Math.max(...unitData.map(unit => unit.streak));

  return (
    <div className="min-h-screen neural-background p-6">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold gradient-text">Progress Dashboard</h1>
          <p className="text-muted-foreground">Track your learning journey across all biology units</p>
        </div>

        {/* Overview Stats - Updated colors to blue */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card className="glass-effect">
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-blue-100 dark:bg-blue-950/30 rounded-full">
                  <Target className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{overallProgress}%</p>
                  <p className="text-sm text-muted-foreground">Overall Progress</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-effect">
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-blue-100 dark:bg-blue-950/30 rounded-full">
                  <Award className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{totalMastered}</p>
                  <p className="text-sm text-muted-foreground">Concepts Mastered</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-effect">
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-orange-100 dark:bg-orange-950/30 rounded-full">
                  <Zap className="w-6 h-6 text-orange-600 dark:text-orange-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{currentStreak}</p>
                  <p className="text-sm text-muted-foreground">Day Streak</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-effect">
            <CardContent className="p-6">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-purple-100 dark:bg-purple-950/30 rounded-full">
                  <TrendingUp className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold">87%</p>
                  <p className="text-sm text-muted-foreground">This Week</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Unit Progress with Spinning Synapses */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="glass-effect">
              <CardHeader>
                <CardTitle>Neural Pathway Development</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Watch your neural connections strengthen as you master each biology unit
                </p>
              </CardHeader>
              <CardContent className="space-y-8">
                {unitData.map((unit, index) => {
                  const IconComponent = unit.icon;
                  return (
                    <div key={unit.id} className="relative">
                      <div className="flex items-center space-x-6">
                        {/* Icon with Spinning Synapses */}
                        <div className="relative w-16 h-16 flex-shrink-0">
                          <SpinningSynapse 
                            masteryLevel={unit.progress} 
                            size={64}
                            index={index}
                          />
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div className="p-3 bg-white dark:bg-card rounded-full border-2 border-muted z-10">
                              <IconComponent className="w-6 h-6 text-foreground" />
                            </div>
                          </div>
                        </div>
                        
                        {/* Unit Details */}
                        <div className="flex-1 space-y-3">
                          <div className="flex items-center justify-between">
                            <div>
                              <h3 className="font-medium text-foreground">{unit.name}</h3>
                              <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                                <span>{unit.mastered} mastered</span>
                                <span>{unit.learning} learning</span>
                                <span>Last: {unit.lastActivity}</span>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="font-medium text-foreground">{unit.progress}%</p>
                              <div className="flex items-center space-x-1">
                                <Zap className="w-3 h-3 text-orange-500" />
                                <span className="text-xs text-muted-foreground">{unit.streak}d</span>
                              </div>
                            </div>
                          </div>
                          
                          {/* Progress Bar with Neural Glow - Updated to blue */}
                          <div className="relative">
                            <Progress value={unit.progress} className="h-3" />
                            <div 
                              className="absolute top-0 left-0 h-3 rounded-full transition-all duration-1000"
                              style={{
                                width: `${unit.progress}%`,
                                background: `linear-gradient(90deg, 
                                  rgba(59, 130, 246, 0.6) 0%, 
                                  rgba(59, 130, 246, 0.8) 50%, 
                                  rgba(59, 130, 246, 1) 100%)`,
                                boxShadow: `0 0 ${Math.max(4, unit.progress / 10)}px rgba(59, 130, 246, 0.5)`
                              }}
                            />
                          </div>
                          
                          {/* Neural Activity Indicator - Updated to blue */}
                          <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                            <div className="flex space-x-1">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <div
                                  key={i}
                                  className={`w-1 h-3 rounded-full transition-all duration-300 ${
                                    i < Math.floor(unit.progress / 20) 
                                      ? 'bg-blue-500 animate-pulse' 
                                      : 'bg-muted'
                                  }`}
                                  style={{
                                    animationDelay: `${i * 0.1}s`,
                                    animationDuration: '1.5s'
                                  }}
                                />
                              ))}
                            </div>
                            <span>Neural activity: {unit.progress >= 80 ? 'High' : unit.progress >= 60 ? 'Medium' : unit.progress >= 40 ? 'Low' : 'Minimal'}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>

            {/* Weekly Activity - Updated to blue */}
            <Card className="glass-effect">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Weekly Activity</CardTitle>
                  <div className="flex space-x-2">
                    <Button 
                      size="sm" 
                      variant={selectedPeriod === 'week' ? 'default' : 'outline'}
                      onClick={() => setSelectedPeriod('week')}
                    >
                      Week
                    </Button>
                    <Button 
                      size="sm" 
                      variant={selectedPeriod === 'month' ? 'default' : 'outline'}
                      onClick={() => setSelectedPeriod('month')}
                    >
                      Month
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-7 gap-4">
                  {weeklyData.map((day, index) => (
                    <div key={index} className="text-center space-y-2">
                      <div className="text-xs text-muted-foreground font-medium">{day.day}</div>
                      <div 
                        className="bg-blue-500 rounded-sm mx-auto transition-all duration-300 hover:bg-blue-600 relative overflow-hidden"
                        style={{ 
                          height: `${Math.max(day.concepts * 8, 8)}px`,
                          width: '20px'
                        }}
                      >
                        {/* Neural activity sparkles */}
                        {day.concepts > 0 && (
                          <div 
                            className="absolute inset-0 opacity-60"
                            style={{
                              background: `linear-gradient(45deg, 
                                transparent 0%, 
                                rgba(255, 255, 255, 0.3) 50%, 
                                transparent 100%)`,
                              animation: `shimmer 2s ease-in-out infinite`,
                              animationDelay: `${index * 0.2}s`
                            }}
                          />
                        )}
                      </div>
                      <div className="text-xs text-muted-foreground">{day.concepts}</div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex items-center justify-between text-sm text-muted-foreground">
                  <span>Concepts learned this week</span>
                  <span>{weeklyData.reduce((sum, day) => sum + day.concepts, 0)} total</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            {/* Overall Progress Ring with Synapses */}
            <Card className="glass-effect">
              <CardHeader>
                <CardTitle>Overall Neural Development</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-col items-center space-y-4">
                <div className="relative">
                  <SpinningSynapse 
                    masteryLevel={overallProgress} 
                    size={140}
                    index={0}
                  />
                  <ProgressRing progress={overallProgress} />
                </div>
                <div className="text-center">
                  <p className="text-sm text-muted-foreground">
                    {totalMastered} of {totalConcepts} concepts mastered
                  </p>
                  <Badge variant="outline" className="mt-2">
                    {totalConcepts - totalMastered} remaining
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Recent Achievements - Updated colors to blue */}
            <Card className="glass-effect">
              <CardHeader>
                <CardTitle>Achievements</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {achievements.map((achievement) => (
                  <div 
                    key={achievement.id} 
                    className={`flex items-center space-x-3 p-3 rounded-lg transition-colors ${
                      achievement.earned 
                        ? 'bg-blue-50 border border-blue-200 dark:bg-blue-950/20 dark:border-blue-800/30' 
                        : 'bg-muted/50'
                    }`}
                  >
                    <div className="text-2xl">{achievement.icon}</div>
                    <div className="flex-1">
                      <h4 className="font-medium text-sm text-foreground">{achievement.name}</h4>
                      <p className="text-xs text-muted-foreground">{achievement.description}</p>
                      {achievement.earned && (
                        <p className="text-xs text-blue-600 dark:text-blue-400 mt-1">{achievement.date}</p>
                      )}
                      {!achievement.earned && achievement.progress && (
                        <Progress value={(achievement.progress / 10) * 100} className="h-1 mt-2" />
                      )}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <Card className="glass-effect">
              <CardHeader>
                <CardTitle>This Week</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Study Time</span>
                  <span className="font-medium text-foreground">5.2 hours</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Concepts Reviewed</span>
                  <span className="font-medium text-foreground">18</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Quiz Average</span>
                  <span className="font-medium text-foreground">84%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Streak</span>
                  <div className="flex items-center space-x-1">
                    <Zap className="w-4 h-4 text-orange-500" />
                    <span className="font-medium text-foreground">{currentStreak} days</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      
      {/* Custom CSS for additional animations */}
      <style jsx>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}