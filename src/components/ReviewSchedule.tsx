import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { EnhancedCard, EnhancedCardHeader, EnhancedCardContent, StatsCard } from './EnhancedCard';
import {
  Calendar,
  Clock,
  Brain,
  Target,
  Zap,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  BookOpen,
  TrendingUp,
  FlaskConical,
  Microscope,
  Dna,
  TreePine
} from 'lucide-react';

const reviewData = {
  today: [
    {
      id: 'cell-theory',
      title: 'Cell Theory',
      unit: 'Cells',
      icon: Microscope,
      difficulty: 'Medium',
      timeEstimate: '5 min',
      lastReviewed: '3 days ago',
      retention: 0.6,
      priority: 'high'
    },
    {
      id: 'photosynthesis',
      title: 'Photosynthesis',
      unit: 'Plant & Animal Structures',
      icon: TreePine,
      difficulty: 'Easy',
      timeEstimate: '3 min',
      lastReviewed: '1 week ago',
      retention: 0.3,
      priority: 'critical'
    },
    {
      id: 'enzymes',
      title: 'Enzymes',
      unit: 'Biochemistry',
      icon: FlaskConical,
      difficulty: 'Hard',
      timeEstimate: '8 min',
      lastReviewed: '5 days ago',
      retention: 0.4,
      priority: 'high'
    }
  ],
  upcoming: [
    {
      id: 'dna-genes',
      title: 'DNA & Genes',
      unit: 'Genetics',
      icon: Dna,
      difficulty: 'Medium',
      timeEstimate: '6 min',
      scheduledFor: 'Tomorrow',
      retention: 0.7,
      priority: 'medium'
    },
    {
      id: 'cell-structures',
      title: 'Cell Structures',
      unit: 'Cells',
      icon: Microscope,
      difficulty: 'Medium',
      timeEstimate: '7 min',
      scheduledFor: 'In 2 days',
      retention: 0.8,
      priority: 'low'
    }
  ]
};

const scheduleStats = {
  todayTotal: 16,
  weeklyTotal: 45,
  retention: 78,
  streak: 12
};

// Updated priority colors for better dark mode support and blue theme
const getPriorityColor = (priority) => {
  switch (priority) {
    case 'critical': 
      return 'bg-red-100 text-red-800 border-red-200 dark:bg-red-950/30 dark:text-red-400 dark:border-red-800/30';
    case 'high': 
      return 'bg-orange-100 text-orange-800 border-orange-200 dark:bg-orange-950/30 dark:text-orange-400 dark:border-orange-800/30';
    case 'medium': 
      return 'bg-blue-100 text-blue-800 border-blue-200 dark:bg-blue-950/30 dark:text-blue-400 dark:border-blue-800/30';
    case 'low': 
      return 'bg-green-100 text-green-800 border-green-200 dark:bg-green-950/30 dark:text-green-400 dark:border-green-800/30';
    default: 
      return 'bg-muted text-muted-foreground border-border';
  }
};

const RetentionBar = ({ retention, size = 'default' }) => {
  const width = size === 'small' ? 'w-16' : 'w-full';
  const height = size === 'small' ? 'h-1' : 'h-2';
  
  return (
    <div className={`${width} ${height} bg-muted rounded-full overflow-hidden`}>
      <div 
        className={`${height} transition-all duration-1000 ease-out rounded-full ${
          retention >= 0.8 ? 'bg-green-500' :
          retention >= 0.6 ? 'bg-blue-500' :
          retention >= 0.4 ? 'bg-orange-500' : 'bg-red-500'
        }`}
        style={{ width: `${retention * 100}%` }}
      />
    </div>
  );
};

export default function ReviewSchedule() {
  const [selectedTab, setSelectedTab] = useState('today');
  const [completedReviews, setCompletedReviews] = useState(new Set());

  const handleCompleteReview = (reviewId) => {
    setCompletedReviews(prev => new Set([...prev, reviewId]));
  };

  return (
    <div className="min-h-screen neural-background p-6">
      <div className="max-w-7xl mx-auto space-y-8 animate-fade-in">
        {/* Header */}
        <div className="space-y-2">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg">
              <Calendar className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold gradient-text">Review Schedule</h1>
              <p className="text-muted-foreground">Spaced repetition for optimal retention</p>
            </div>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <StatsCard
            title="Today's Reviews"
            value={scheduleStats.todayTotal}
            icon={<Clock className="w-5 h-5 text-blue-600 dark:text-blue-400" />}
            description="minutes estimated"
            trend={{ value: 12, isPositive: true }}
          />
          <StatsCard
            title="Weekly Target"
            value={`${scheduleStats.weeklyTotal}/60`}
            icon={<Target className="w-5 h-5 text-blue-600 dark:text-blue-400" />}
            description="reviews completed"
            trend={{ value: 8, isPositive: true }}
          />
          <StatsCard
            title="Avg Retention"
            value={`${scheduleStats.retention}%`}
            icon={<Brain className="w-5 h-5 text-blue-600 dark:text-blue-400" />}
            description="memory strength"
            trend={{ value: 5, isPositive: true }}
          />
          <StatsCard
            title="Study Streak"
            value={`${scheduleStats.streak}d`}
            icon={<Zap className="w-5 h-5 text-orange-600 dark:text-orange-400" />}
            description="consecutive days"
            trend={{ value: 2, isPositive: true }}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Review Schedule */}
          <div className="lg:col-span-2 space-y-6">
            <EnhancedCard gradient>
              <EnhancedCardHeader
                icon={<RefreshCw className="w-5 h-5 text-blue-600 dark:text-blue-400" />}
              >
                <CardTitle className="text-foreground">Spaced Repetition Schedule</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Scientifically optimized review intervals for maximum retention
                </p>
              </EnhancedCardHeader>
              
              <CardContent>
                <Tabs value={selectedTab} onValueChange={setSelectedTab}>
                  <TabsList className="grid w-full grid-cols-2 mb-6">
                    <TabsTrigger value="today" className="flex items-center space-x-2">
                      <Clock className="w-4 h-4" />
                      <span>Today ({reviewData.today.length})</span>
                    </TabsTrigger>
                    <TabsTrigger value="upcoming" className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4" />
                      <span>Upcoming ({reviewData.upcoming.length})</span>
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="today" className="space-y-4">
                    {reviewData.today.length === 0 ? (
                      <div className="text-center py-12">
                        <CheckCircle2 className="w-12 h-12 text-green-500 mx-auto mb-4" />
                        <h3 className="font-medium mb-2 text-foreground">All caught up!</h3>
                        <p className="text-muted-foreground text-sm">
                          No reviews scheduled for today. Great job staying on track!
                        </p>
                      </div>
                    ) : (
                      reviewData.today.map((review) => {
                        const IconComponent = review.icon;
                        const isCompleted = completedReviews.has(review.id);
                        
                        return (
                          <EnhancedCard 
                            key={review.id} 
                            className={`transition-all duration-300 ${
                              isCompleted ? 'opacity-60 bg-green-50 dark:bg-green-950/20' : ''
                            }`}
                            hover={!isCompleted}
                            neural={review.priority === 'critical'}
                            glow={review.priority === 'critical'}
                          >
                            <CardContent className="p-6">
                              <div className="flex items-center justify-between">
                                <div className="flex items-center space-x-4">
                                  <div className={`p-3 rounded-xl transition-all duration-200 ${
                                    isCompleted 
                                      ? 'bg-green-100 dark:bg-green-950/30' 
                                      : 'bg-gradient-to-br from-muted to-accent'
                                  }`}>
                                    {isCompleted ? (
                                      <CheckCircle2 className="w-6 h-6 text-green-600 dark:text-green-400" />
                                    ) : (
                                      <IconComponent className="w-6 h-6 text-foreground" />
                                    )}
                                  </div>
                                  
                                  <div className="space-y-1">
                                    <div className="flex items-center space-x-2">
                                      <h3 className={`font-medium text-foreground ${isCompleted ? 'line-through opacity-60' : ''}`}>
                                        {review.title}
                                      </h3>
                                      <Badge variant="outline" className="text-xs">
                                        {review.unit}
                                      </Badge>
                                    </div>
                                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                                      <span>{review.timeEstimate}</span>
                                      <span>•</span>
                                      <span>{review.difficulty}</span>
                                      <span>•</span>
                                      <span>Last: {review.lastReviewed}</span>
                                    </div>
                                    <div className="flex items-center space-x-2 mt-2">
                                      <span className="text-xs text-muted-foreground">Retention:</span>
                                      <RetentionBar retention={review.retention} size="small" />
                                      <span className="text-xs font-medium text-foreground">{Math.round(review.retention * 100)}%</span>
                                    </div>
                                  </div>
                                </div>
                                
                                <div className="flex items-center space-x-3">
                                  <Badge className={`text-xs ${getPriorityColor(review.priority)}`}>
                                    {review.priority === 'critical' && <AlertTriangle className="w-3 h-3 mr-1" />}
                                    {review.priority.charAt(0).toUpperCase() + review.priority.slice(1)}
                                  </Badge>
                                  
                                  {!isCompleted ? (
                                    <Button 
                                      size="sm"
                                      onClick={() => handleCompleteReview(review.id)}
                                      className="animate-glow bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-500 dark:hover:bg-blue-600"
                                    >
                                      <BookOpen className="w-4 h-4 mr-2" />
                                      Review
                                    </Button>
                                  ) : (
                                    <Button size="sm" variant="outline" disabled>
                                      <CheckCircle2 className="w-4 h-4 mr-2" />
                                      Complete
                                    </Button>
                                  )}
                                </div>
                              </div>
                            </CardContent>
                          </EnhancedCard>
                        );
                      })
                    )}
                  </TabsContent>

                  <TabsContent value="upcoming" className="space-y-4">
                    {reviewData.upcoming.map((review) => {
                      const IconComponent = review.icon;
                      
                      return (
                        <EnhancedCard key={review.id} hover>
                          <CardContent className="p-6">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-4">
                                <div className="p-3 bg-gradient-to-br from-muted to-accent rounded-xl">
                                  <IconComponent className="w-6 h-6 text-foreground" />
                                </div>
                                
                                <div className="space-y-1">
                                  <div className="flex items-center space-x-2">
                                    <h3 className="font-medium text-foreground">{review.title}</h3>
                                    <Badge variant="outline" className="text-xs">
                                      {review.unit}
                                    </Badge>
                                  </div>
                                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                                    <span>{review.timeEstimate}</span>
                                    <span>•</span>
                                    <span>{review.difficulty}</span>
                                    <span>•</span>
                                    <span>Due: {review.scheduledFor}</span>
                                  </div>
                                  <div className="flex items-center space-x-2 mt-2">
                                    <span className="text-xs text-muted-foreground">Retention:</span>
                                    <RetentionBar retention={review.retention} size="small" />
                                    <span className="text-xs font-medium text-foreground">{Math.round(review.retention * 100)}%</span>
                                  </div>
                                </div>
                              </div>
                              
                              <Badge className={`text-xs ${getPriorityColor(review.priority)}`}>
                                {review.priority.charAt(0).toUpperCase() + review.priority.slice(1)}
                              </Badge>
                            </div>
                          </CardContent>
                        </EnhancedCard>
                      );
                    })}
                  </TabsContent>
                </Tabs>
              </CardContent>
            </EnhancedCard>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Retention Insights */}
            <EnhancedCard neural>
              <EnhancedCardHeader
                icon={<TrendingUp className="w-5 h-5 text-blue-600 dark:text-blue-400" />}
              >
                <CardTitle className="text-base text-foreground">Retention Insights</CardTitle>
              </EnhancedCardHeader>
              <EnhancedCardContent className="space-y-4">
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-foreground">Overall Retention</span>
                      <span className="font-medium text-foreground">{scheduleStats.retention}%</span>
                    </div>
                    <RetentionBar retention={scheduleStats.retention / 100} />
                  </div>
                  
                  <div className="pt-3 border-t border-border text-xs text-muted-foreground space-y-2">
                    <p>• Studies show optimal retention occurs at 24h, 3d, 7d, 21d intervals</p>
                    <p>• Your personalized schedule adapts based on performance</p>
                    <p>• Consistent daily reviews improve long-term memory</p>
                  </div>
                </div>
              </EnhancedCardContent>
            </EnhancedCard>

            {/* Quick Actions */}
            <EnhancedCard>
              <EnhancedCardHeader>
                <CardTitle className="text-base text-foreground">Quick Actions</CardTitle>
              </EnhancedCardHeader>
              <EnhancedCardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start text-foreground">
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Review All Critical
                </Button>
                <Button variant="outline" className="w-full justify-start text-foreground">
                  <Calendar className="w-4 h-4 mr-2" />
                  Reschedule Reviews
                </Button>
                <Button variant="outline" className="w-full justify-start text-foreground">
                  <Target className="w-4 h-4 mr-2" />
                  Adjust Difficulty
                </Button>
              </EnhancedCardContent>
            </EnhancedCard>

            {/* Study Tips */}
            <EnhancedCard gradient>
              <EnhancedCardHeader
                icon={<Brain className="w-5 h-5 text-blue-600 dark:text-blue-400" />}
              >
                <CardTitle className="text-base text-foreground">Study Tip</CardTitle>
              </EnhancedCardHeader>
              <EnhancedCardContent>
                <div className="space-y-2">
                  <h4 className="font-medium text-sm text-foreground">Active Recall</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Try to recall information before looking at the answer. This strengthens neural pathways 
                    and improves long-term retention by up to 50%.
                  </p>
                </div>
              </EnhancedCardContent>
            </EnhancedCard>
          </div>
        </div>
      </div>
    </div>
  );
}