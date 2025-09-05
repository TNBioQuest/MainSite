import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { 
  Brain,
  Target,
  Zap,
  RefreshCw,
  Users,
  CheckCircle2,
  Clock,
  TrendingUp
} from 'lucide-react';

export const LearningMethodologyExplanation = () => {
  return (
    <Card className="mb-8 border border-gray-200 dark:border-gray-800 shadow-lg animate-fade-in">
      <CardHeader className="pb-4">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800">
            <Brain className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <CardTitle className="text-xl text-foreground">BioQuest's Advanced Learning System</CardTitle>
            <p className="text-sm text-muted-foreground">
              Experience our scientifically-optimized blend of traditional and inquiry-based learning
            </p>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Traditional + Inquiry Approach */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800">
                <Users className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="font-semibold text-foreground">Hybrid Learning Approach</h3>
            </div>
            <div className="space-y-3 text-sm text-muted-foreground">
              <div className="flex items-start space-x-2">
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                <p><strong className="text-foreground">Traditional Foundation:</strong> Structured content delivery ensures comprehensive coverage of essential concepts</p>
              </div>
              <div className="flex items-start space-x-2">
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                <p><strong className="text-foreground">Inquiry-Based Exploration:</strong> Interactive questions and self-directed resource exploration promote deep thinking</p>
              </div>
              <div className="flex items-start space-x-2">
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                <p><strong className="text-foreground">Active Learning:</strong> Multiple modalities (video, text, 3D models) engage different learning styles</p>
              </div>
            </div>
          </div>
          
          {/* Personalized Reviews */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800">
                <RefreshCw className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="font-semibold text-foreground">Intelligent Review System</h3>
            </div>
            <div className="space-y-3 text-sm text-muted-foreground">
              <div className="flex items-start space-x-2">
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                <p><strong className="text-foreground">Spaced Repetition:</strong> Automatic scheduling based on forgetting curve algorithms</p>
              </div>
              <div className="flex items-start space-x-2">
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                <p><strong className="text-foreground">Adaptive Difficulty:</strong> Review frequency adjusts based on your performance and retention patterns</p>
              </div>
              <div className="flex items-start space-x-2">
                <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                <p><strong className="text-foreground">Neural Pathways:</strong> Strengthens long-term memory through strategic repetition timing</p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Key Benefits */}
        <div className="border-t border-gray-200 dark:border-gray-800 pt-6">
          <h4 className="font-semibold text-foreground mb-4 flex items-center">
            <Target className="w-4 h-4 mr-2 text-blue-600 dark:text-blue-400" />
            Why This Approach Works for Easy Memorization
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800">
              <div className="flex items-center space-x-2 mb-2">
                <Brain className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span className="font-medium text-sm text-foreground">Cognitive Load</span>
              </div>
              <p className="text-xs text-muted-foreground">
                Information is chunked and presented progressively to prevent overwhelm
              </p>
            </div>
            <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800">
              <div className="flex items-center space-x-2 mb-2">
                <Zap className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span className="font-medium text-sm text-foreground">Active Recall</span>
              </div>
              <p className="text-xs text-muted-foreground">
                Frequent testing strengthens neural connections for better retention
              </p>
            </div>
            <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800">
              <div className="flex items-center space-x-2 mb-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span className="font-medium text-sm text-foreground">Mastery Focus</span>
              </div>
              <p className="text-xs text-muted-foreground">
                Personalized review ensures concepts move to long-term memory
              </p>
            </div>
          </div>
        </div>
        
        <div className="bg-blue-50 dark:bg-blue-950/20 p-4 rounded-lg border border-blue-200 dark:border-blue-800/30">
          <p className="text-sm text-blue-800 dark:text-blue-300">
            <strong>Research-Backed Results:</strong> Studies show this combination of structured learning with 
            personalized spaced repetition can improve long-term retention by up to 200% compared to traditional study methods.
          </p>
        </div>
      </CardContent>
    </Card>
  );
};