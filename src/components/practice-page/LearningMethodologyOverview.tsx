import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { 
  Play, 
  ArrowLeft, 
  Brain,
  Microscope,
  FlaskConical,
  Dna,
  TreePine,
  Clock,
  CheckCircle2,
  ChevronRight
} from 'lucide-react';
import { practiceTopics } from './data';

export const LearningMethodologyOverview = () => {
  const navigate = useNavigate();

  // Group topics by unit for better organization
  const topicsByUnit = practiceTopics.reduce((acc, topic) => {
    const unit = topic.unit;
    if (!acc[unit]) {
      acc[unit] = [];
    }
    acc[unit].push(topic);
    return acc;
  }, {} as Record<string, typeof practiceTopics>);

  const unitConfig = {
    'Unit 1: Cells': {
      icon: Microscope,
    },
    'Unit 2: Genetics': {
      icon: Dna,
    },
    'Unit 3: Plant & Animal Structures': {
      icon: TreePine,
    },
    'Unit 4: Biochemistry': {
      icon: FlaskConical,
    }
  };

  return (
    <div className="min-h-screen neural-background p-6">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Back Button */}
        <Button
          onClick={() => navigate('/knowledge-map')}
          variant="ghost"
          className="mb-6 -ml-2 hover:bg-white/50 dark:hover:bg-gray-800/50"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Knowledge Map
        </Button>

        {/* Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center space-x-3 p-4 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl border border-gray-200/50 dark:border-gray-700/50">
            <div className="p-2 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl">
              <Brain className="w-6 h-6 text-white" />
            </div>
            <div className="text-left">
              <h1 className="text-2xl font-bold">Practice Hub</h1>
              <p className="text-sm text-muted-foreground">Choose a topic to start learning</p>
            </div>
          </div>
        </div>

        {/* Units Grid - All Blue Theme */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {Object.entries(topicsByUnit).map(([unit, topics]) => {
            const config = unitConfig[unit];
            const IconComponent = config.icon;
            
            return (
              <Card 
                key={unit} 
                className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border-0 shadow-xl hover:shadow-2xl transition-all duration-300 group overflow-hidden"
              >
                <CardContent className="p-0">
                  {/* Unit Header - Consistent Blue Theme */}
                  <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 text-white relative overflow-hidden">
                    <div className="relative z-10">
                      <div className="flex items-center space-x-3 mb-2">
                        <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                          <IconComponent className="w-6 h-6" />
                        </div>
                        <h2 className="text-xl font-bold">{unit}</h2>
                      </div>
                      <p className="text-white/90 text-sm">
                        {topics.length} interactive topics • Complete learning experience
                      </p>
                    </div>
                    
                    {/* Background decoration */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16" />
                    <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-12 -translate-x-12" />
                  </div>

                  {/* Topics List */}
                  <div className="p-6 space-y-3">
                    {topics.map((topic) => (
                      <div
                        key={topic.id}
                        onClick={() => navigate(`/practice/${topic.id}`)}
                        className="p-4 rounded-xl border border-gray-200/50 dark:border-gray-700/50 hover:bg-blue-50/50 dark:hover:bg-blue-950/20 cursor-pointer transition-all duration-200 group/topic"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3 flex-1">
                            <div className="p-2 bg-blue-50 dark:bg-blue-950/30 rounded-lg">
                              <Play className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                            </div>
                            <div className="flex-1">
                              <h3 className="font-medium group-hover/topic:text-blue-600 dark:group-hover/topic:text-blue-400 transition-colors">
                                {topic.title}
                              </h3>
                              <div className="flex items-center space-x-4 mt-1">
                                <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                                  <Clock className="w-3 h-3" />
                                  <span>{topic.duration}</span>
                                </div>
                                <Badge variant="outline" className="text-xs px-2 py-0">
                                  {topic.difficulty}
                                </Badge>
                              </div>
                            </div>
                          </div>
                          <ChevronRight className="w-5 h-5 text-muted-foreground group-hover/topic:translate-x-1 group-hover/topic:text-blue-600 dark:group-hover/topic:text-blue-400 transition-all" />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Unit Footer */}
                  <div className="px-6 pb-6">
                    <div className="flex items-center justify-between text-sm text-muted-foreground bg-blue-50/50 dark:bg-blue-950/20 rounded-lg p-3">
                      <div className="flex items-center space-x-2">
                        <Brain className="w-4 h-4" />
                        <span>Interactive Experience</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <CheckCircle2 className="w-4 h-4 text-blue-500" />
                        <span>All Available</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <Card className="bg-gradient-to-r from-blue-500/10 to-blue-600/10 border-0 backdrop-blur-sm">
            <CardContent className="p-8">
              <div className="flex items-center justify-center space-x-3 mb-4">
                <Brain className="w-8 h-8 text-blue-600 dark:text-blue-400" />
                <h3 className="text-xl font-bold">Ready to Learn?</h3>
              </div>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                Each topic includes interactive videos, resources, quizzes, and reflection activities designed for deep understanding.
              </p>
              <Button 
                onClick={() => navigate('/knowledge-map')}
                variant="outline"
                className="bg-white/50 dark:bg-gray-800/50 hover:bg-white dark:hover:bg-gray-800"
              >
                Explore Knowledge Map
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};