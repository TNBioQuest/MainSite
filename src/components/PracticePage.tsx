import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  ArrowLeft, 
  ArrowRight,
  CheckCircle2, 
  Brain,
  BookOpen,
  Play,
  X
} from 'lucide-react';

// Import extracted components and data
import { LearningMethodologyOverview } from './practice-page/LearningMethodologyOverview';
import { InteractiveVideo } from './practice-page/InteractiveVideo';
import { curriculumContent, PHASES } from './practice-page/data';

// Import remaining phase components
import { ResourcesPage } from './practice-page/ResourcesPage';
import { EnhancedQuiz } from './practice-page/EnhancedQuiz';
import { FinalReflection } from './practice-page/FinalReflection';

// Main Practice Page Component
export default function PracticePage() {
  const { conceptId } = useParams();
  const navigate = useNavigate();
  const [currentPhase, setCurrentPhase] = useState(PHASES.VIDEO);
  const [phaseProgress, setPhaseProgress] = useState({});
  const [sessionComplete, setSessionComplete] = useState(false);

  // If no conceptId is provided, show the learning methodology overview
  if (!conceptId) {
    return <LearningMethodologyOverview />;
  }

  const concept = curriculumContent[conceptId];

  if (!concept) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="w-full max-w-md text-center border border-gray-200 dark:border-gray-800">
          <CardContent className="p-8">
            <h2 className="text-xl mb-4 text-foreground">Concept Not Found</h2>
            <p className="text-muted-foreground mb-4">
              This topic might not be available yet or the link may be incorrect.
            </p>
            <Button onClick={() => navigate('/knowledge-map')}>
              Return to Knowledge Map
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const handlePhaseComplete = (phase, data = null) => {
    setPhaseProgress(prev => ({ ...prev, [phase]: data || true }));
    
    // Move to next phase
    switch (phase) {
      case PHASES.VIDEO:
        setCurrentPhase(PHASES.RESOURCES);
        break;
      case PHASES.RESOURCES:
        setCurrentPhase(PHASES.QUIZ);
        break;
      case PHASES.QUIZ:
        setCurrentPhase(PHASES.REFLECTION);
        break;
      case PHASES.REFLECTION:
        setSessionComplete(true);
        break;
    }
  };

  const getPhaseNumber = (phase) => {
    const phases = [PHASES.VIDEO, PHASES.RESOURCES, PHASES.QUIZ, PHASES.REFLECTION];
    return phases.indexOf(phase) + 1;
  };

  if (sessionComplete) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-6">
        <div className="max-w-4xl mx-auto">
          <Card className="text-center border border-gray-200 dark:border-gray-800 shadow-lg animate-scale-in">
            <CardContent className="p-12">
              <div className="w-20 h-20 bg-white dark:bg-gray-900 border-2 border-blue-200 dark:border-blue-800 rounded-full mx-auto mb-6 flex items-center justify-center shadow-lg">
                <CheckCircle2 className="w-10 h-10 text-blue-600 dark:text-blue-400" />
              </div>
              
              <h1 className="text-3xl font-bold mb-4 text-foreground">
                Learning Session Complete!
              </h1>
              
              <p className="text-lg text-muted-foreground mb-8">
                Congratulations! You've successfully completed the comprehensive learning flow for <strong>{concept.title}</strong>.
              </p>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800">
                  <CheckCircle2 className="w-6 h-6 text-blue-600 dark:text-blue-400 mx-auto mb-2" />
                  <p className="text-sm font-medium">Interactive Video</p>
                </div>
                <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800">
                  <CheckCircle2 className="w-6 h-6 text-blue-600 dark:text-blue-400 mx-auto mb-2" />
                  <p className="text-sm font-medium">Resource Exploration</p>
                </div>
                <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800">
                  <CheckCircle2 className="w-6 h-6 text-blue-600 dark:text-blue-400 mx-auto mb-2" />
                  <p className="text-sm font-medium">Enhanced Quiz</p>
                </div>
                <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800">
                  <CheckCircle2 className="w-6 h-6 text-blue-600 dark:text-blue-400 mx-auto mb-2" />
                  <p className="text-sm font-medium">Deep Reflection</p>
                </div>
              </div>

              <div className="flex justify-center space-x-4">
                <Button 
                  onClick={() => navigate('/knowledge-map')}
                  variant="outline"
                >
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Knowledge Map
                </Button>
                <Button 
                  onClick={() => navigate('/progress')} 
                  className="bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-500 dark:hover:bg-blue-600"
                >
                  View Progress <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background relative">
      {/* Full Screen Practice Interface */}
      
      {/* Minimal Top Bar */}
      <div className="absolute top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800">
        <div className="flex items-center justify-between p-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/knowledge-map')}
            className="flex items-center space-x-2"
          >
            <X className="w-4 h-4" />
            <span className="hidden sm:inline">Exit Practice</span>
          </Button>
          
          <div className="text-center">
            <Badge variant="outline" className="mb-1">{concept.unit}</Badge>
            <h1 className="text-xl font-bold text-foreground">{concept.title}</h1>
          </div>
          
          <div className="text-right">
            <p className="text-sm text-muted-foreground">Phase {getPhaseNumber(currentPhase)} of 4</p>
            <div className="w-24 bg-gray-200 dark:bg-gray-800 rounded-full h-1.5">
              <div 
                className="bg-blue-600 h-1.5 rounded-full transition-all duration-300" 
                style={{width: `${(getPhaseNumber(currentPhase) / 4) * 100}%`}}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Phase Content - Full Screen */}
      <div className="pt-20 min-h-screen flex items-center justify-center p-6">
        <div className="w-full max-w-6xl animate-fade-in">
          {currentPhase === PHASES.VIDEO && (
            <InteractiveVideo
              videoData={concept.video}
              onComplete={() => handlePhaseComplete(PHASES.VIDEO)}
              onAttentionCheck={(time, correct) => {
                console.log(`Attention check at ${time}s: ${correct ? 'correct' : 'incorrect'}`);
              }}
            />
          )}

          {currentPhase === PHASES.RESOURCES && (
            <ResourcesPage
              resourceData={concept.resources}
              concepts={concept.resources.concepts}
              onComplete={() => handlePhaseComplete(PHASES.RESOURCES)}
            />
          )}

          {currentPhase === PHASES.QUIZ && (
            <EnhancedQuiz
              quizData={concept.quiz}
              onComplete={() => handlePhaseComplete(PHASES.QUIZ)}
            />
          )}

          {currentPhase === PHASES.REFLECTION && (
            <FinalReflection
              prompt={concept.finalReflection}
              onComplete={(reflection) => handlePhaseComplete(PHASES.REFLECTION, reflection)}
            />
          )}
        </div>
      </div>

      {/* Floating Phase Indicator */}
      <div className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50">
        <div className="flex items-center space-x-4 bg-white dark:bg-gray-900 px-6 py-3 rounded-full shadow-lg border border-gray-200 dark:border-gray-800">
          {[
            { phase: PHASES.VIDEO, icon: Play, label: 'Video' },
            { phase: PHASES.RESOURCES, icon: BookOpen, label: 'Resources' },
            { phase: PHASES.QUIZ, icon: Brain, label: 'Quiz' },
            { phase: PHASES.REFLECTION, icon: CheckCircle2, label: 'Reflect' }
          ].map(({ phase, icon: Icon, label }, index) => (
            <div
              key={phase}
              className={`flex flex-col items-center space-y-1 ${
                currentPhase === phase ? 'text-blue-600 dark:text-blue-400' : 
                phaseProgress[phase] ? 'text-green-600 dark:text-green-400' : 'text-muted-foreground'
              }`}
            >
              <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                currentPhase === phase ? 'bg-blue-100 dark:bg-blue-950/30' :
                phaseProgress[phase] ? 'bg-green-100 dark:bg-green-950/30' : 'bg-gray-100 dark:bg-gray-800'
              }`}>
                <Icon className="w-4 h-4" />
              </div>
              <span className="text-xs font-medium hidden sm:block">{label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}