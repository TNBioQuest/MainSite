import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { Alert, AlertDescription } from '../ui/alert';
import { 
  BookOpen,
  Play,
  Eye,
  ExternalLink,
  RotateCcw,
  Lightbulb,
  CheckCircle2,
  AlertTriangle,
  ArrowRight
} from 'lucide-react';

interface ResourcesPageProps {
  resourceData: {
    articles: Array<{
      title: string;
      description: string;
      readTime: string;
      type: string;
    }>;
    videos: Array<{
      title: string;
      description: string;
      duration: string;
      type: string;
    }>;
    models: Array<{
      title: string;
      description: string;
      type: string;
    }>;
  };
  concepts: string[];
  onComplete: () => void;
}

export const ResourcesPage: React.FC<ResourcesPageProps> = ({ 
  resourceData, 
  concepts, 
  onComplete 
}) => {
  const [checkedConcepts, setCheckedConcepts] = useState(new Set());
  const [visitedResources, setVisitedResources] = useState(new Set());

  const handleConceptCheck = (concept: string) => {
    setCheckedConcepts(prev => {
      const newSet = new Set(prev);
      if (newSet.has(concept)) {
        newSet.delete(concept);
      } else {
        newSet.add(concept);
      }
      return newSet;
    });
  };

  const handleResourceVisit = (resourceId: string) => {
    setVisitedResources(prev => new Set([...prev, resourceId]));
  };

  const allConceptsChecked = checkedConcepts.size === concepts.length;
  const minResourcesVisited = visitedResources.size >= 3;

  return (
    <div className="space-y-8">
      <Card className="border border-gray-200 dark:border-gray-800 shadow-lg animate-fade-in">
        <CardHeader className="pb-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800">
              <BookOpen className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <CardTitle className="text-foreground">Learning Resources</CardTitle>
              <p className="text-sm text-muted-foreground">
                Explore these materials to deepen your understanding
              </p>
            </div>
          </div>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Resources Section */}
        <div className="space-y-6">
          {/* Articles */}
          <Card className="border border-gray-200 dark:border-gray-800 animate-slide-up" style={{animationDelay: '0.1s'}}>
            <CardHeader className="pb-4">
              <div className="flex items-center space-x-2">
                <BookOpen className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <h3 className="font-medium text-foreground">Articles</h3>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {resourceData.articles.map((article, index) => (
                <div
                  key={index}
                  className={`p-4 border rounded-lg cursor-pointer transition-all hover:shadow-md ${
                    visitedResources.has(`article-${index}`) 
                      ? 'bg-blue-50 border-blue-200 dark:bg-blue-950/20 dark:border-blue-800/30' 
                      : 'hover:bg-gray-50 dark:hover:bg-gray-900 border-gray-200 dark:border-gray-800'
                  }`}
                  onClick={() => handleResourceVisit(`article-${index}`)}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-medium text-foreground">{article.title}</h4>
                      <p className="text-sm text-muted-foreground mt-1">{article.description}</p>
                      <Badge variant="outline" className="mt-2">
                        {article.readTime}
                      </Badge>
                    </div>
                    <ExternalLink className="w-4 h-4 text-muted-foreground" />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Videos */}
          <Card className="border border-gray-200 dark:border-gray-800 animate-slide-up" style={{animationDelay: '0.2s'}}>
            <CardHeader className="pb-4">
              <div className="flex items-center space-x-2">
                <Play className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <h3 className="font-medium text-foreground">Videos</h3>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {resourceData.videos.map((video, index) => (
                <div
                  key={index}
                  className={`p-4 border rounded-lg cursor-pointer transition-all hover:shadow-md ${
                    visitedResources.has(`video-${index}`) 
                      ? 'bg-blue-50 border-blue-200 dark:bg-blue-950/20 dark:border-blue-800/30' 
                      : 'hover:bg-gray-50 dark:hover:bg-gray-900 border-gray-200 dark:border-gray-800'
                  }`}
                  onClick={() => handleResourceVisit(`video-${index}`)}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-medium text-foreground">{video.title}</h4>
                      <p className="text-sm text-muted-foreground mt-1">{video.description}</p>
                      <Badge variant="outline" className="mt-2">
                        {video.duration}
                      </Badge>
                    </div>
                    <Play className="w-4 h-4 text-muted-foreground" />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* 3D Models */}
          <Card className="border border-gray-200 dark:border-gray-800 animate-slide-up" style={{animationDelay: '0.3s'}}>
            <CardHeader className="pb-4">
              <div className="flex items-center space-x-2">
                <Eye className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <h3 className="font-medium text-foreground">3D Models</h3>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              {resourceData.models.map((model, index) => (
                <div
                  key={index}
                  className={`p-4 border rounded-lg cursor-pointer transition-all hover:shadow-md ${
                    visitedResources.has(`model-${index}`) 
                      ? 'bg-blue-50 border-blue-200 dark:bg-blue-950/20 dark:border-blue-800/30' 
                      : 'hover:bg-gray-50 dark:hover:bg-gray-900 border-gray-200 dark:border-gray-800'
                  }`}
                  onClick={() => handleResourceVisit(`model-${index}`)}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="font-medium text-foreground">{model.title}</h4>
                      <p className="text-sm text-muted-foreground mt-1">{model.description}</p>
                      <Badge variant="outline" className="mt-2">
                        Interactive
                      </Badge>
                    </div>
                    <RotateCcw className="w-4 h-4 text-muted-foreground" />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Concepts Checklist */}
        <div className="space-y-6">
          <Card className="border border-gray-200 dark:border-gray-800 animate-slide-up" style={{animationDelay: '0.4s'}}>
            <CardHeader className="pb-4">
              <div className="flex items-center space-x-2">
                <Lightbulb className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <div>
                  <h3 className="font-medium text-foreground">Key Concepts to Master</h3>
                  <p className="text-sm text-muted-foreground">
                    Check off concepts as you understand them from the resources
                  </p>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {concepts.map((concept, index) => (
                  <div
                    key={index}
                    className={`flex items-start space-x-3 p-3 rounded-lg cursor-pointer transition-all ${
                      checkedConcepts.has(concept) 
                        ? 'bg-blue-50 border border-blue-200 dark:bg-blue-950/20 dark:border-blue-800/30' 
                        : 'hover:bg-gray-50 dark:hover:bg-gray-900'
                    }`}
                    onClick={() => handleConceptCheck(concept)}
                  >
                    <div className={`w-5 h-5 rounded border-2 flex items-center justify-center mt-0.5 transition-colors ${
                      checkedConcepts.has(concept) 
                        ? 'bg-blue-500 border-blue-500' 
                        : 'border-gray-300 dark:border-gray-600'
                    }`}>
                      {checkedConcepts.has(concept) && (
                        <CheckCircle2 className="w-3 h-3 text-white" />
                      )}
                    </div>
                    <span className={`flex-1 ${checkedConcepts.has(concept) ? 'text-blue-800 dark:text-blue-300' : 'text-foreground'}`}>
                      {concept}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-800">
                <div className="flex items-center justify-between text-sm mb-2">
                  <span>Concepts Mastered:</span>
                  <span className="font-medium">{checkedConcepts.size}/{concepts.length}</span>
                </div>
                <Progress value={(checkedConcepts.size / concepts.length) * 100} className="h-2" />
              </div>
            </CardContent>
          </Card>

          {/* Progress Summary */}
          <Card className="border border-gray-200 dark:border-gray-800 animate-slide-up" style={{animationDelay: '0.5s'}}>
            <CardHeader className="pb-4">
              <h3 className="font-medium text-foreground">Progress Summary</h3>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm">Resources Explored:</span>
                  <Badge variant={minResourcesVisited ? "default" : "outline"}>
                    {visitedResources.size}/3+ required
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Concepts Understood:</span>
                  <Badge variant={allConceptsChecked ? "default" : "outline"}>
                    {checkedConcepts.size}/{concepts.length}
                  </Badge>
                </div>
              </div>
              
              {allConceptsChecked && minResourcesVisited && (
                <Button 
                  onClick={onComplete}
                  className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-500 dark:hover:bg-blue-600 animate-glow"
                >
                  Continue to Quiz <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              )}
              
              {(!allConceptsChecked || !minResourcesVisited) && (
                <Alert className="mt-4 border-orange-200 dark:border-orange-800">
                  <AlertTriangle className="w-4 h-4" />
                  <AlertDescription>
                    {!minResourcesVisited && "Explore at least 3 resources and "}
                    {!allConceptsChecked && "master all key concepts "}
                    to continue.
                  </AlertDescription>
                </Alert>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};