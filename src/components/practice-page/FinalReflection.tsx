import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Alert, AlertDescription } from '../ui/alert';
import { 
  CheckCircle2, 
  Loader2, 
  Star, 
  ThumbsUp, 
  AlertCircle,
  ArrowRight
} from 'lucide-react';
import { chatGPTService, ChatGPTResponse } from '../../services/chatgpt';

interface FinalReflectionProps {
  prompt: string;
  onComplete: (reflection: string) => void;
}

export const FinalReflection: React.FC<FinalReflectionProps> = ({ prompt, onComplete }) => {
  const [reflection, setReflection] = useState('');
  const [wordCount, setWordCount] = useState(0);
  const [isGrading, setIsGrading] = useState(false);
  const [gradingResult, setGradingResult] = useState<ChatGPTResponse | null>(null);
  const [showResults, setShowResults] = useState(false);

  const handleReflectionChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const text = e.target.value;
    setReflection(text);
    setWordCount(text.trim().split(/\s+/).filter(word => word.length > 0).length);
  };

  const minWords = 100;
  const canSubmit = wordCount >= minWords && !isGrading;

  const handleSubmitForGrading = async () => {
    setIsGrading(true);
    
    try {
      const grading = await chatGPTService.gradeResponse({
        topic: 'Biology - Final Reflection',
        question: prompt,
        studentResponse: reflection,
        gradingCriteria: [
          'Demonstrates comprehensive understanding of biological concepts',
          'Synthesizes information from multiple sources effectively',
          'Uses appropriate scientific terminology throughout',
          'Shows critical thinking and analysis',
          'Provides clear examples and explanations',
          'Demonstrates ability to connect concepts to real-world applications'
        ]
      });

      setGradingResult(grading);
      setShowResults(true);
    } catch (error) {
      console.error('Error grading reflection:', error);
      // Show error but allow completion
      setShowResults(true);
    } finally {
      setIsGrading(false);
    }
  };

  const handleComplete = () => {
    onComplete(reflection);
  };

  const getUnderstandingIcon = (understanding: string) => {
    switch (understanding) {
      case 'excellent': return <Star className="w-5 h-5 text-yellow-500" />;
      case 'good': return <ThumbsUp className="w-5 h-5 text-green-500" />;
      case 'sufficient': return <CheckCircle2 className="w-5 h-5 text-blue-500" />;
      case 'insufficient': return <AlertCircle className="w-5 h-5 text-red-500" />;
      default: return <CheckCircle2 className="w-5 h-5 text-gray-500" />;
    }
  };

  const getUnderstandingColor = (understanding: string) => {
    switch (understanding) {
      case 'excellent': return 'bg-yellow-50 border-yellow-200 dark:bg-yellow-950/20 dark:border-yellow-800/30 text-yellow-800 dark:text-yellow-300';
      case 'good': return 'bg-green-50 border-green-200 dark:bg-green-950/20 dark:border-green-800/30 text-green-800 dark:text-green-300';
      case 'sufficient': return 'bg-blue-50 border-blue-200 dark:bg-blue-950/20 dark:border-blue-800/30 text-blue-800 dark:text-blue-300';
      case 'insufficient': return 'bg-red-50 border-red-200 dark:bg-red-950/20 dark:border-red-800/30 text-red-800 dark:text-red-300';
      default: return 'bg-gray-50 border-gray-200 dark:bg-gray-950/20 dark:border-gray-800/30 text-gray-800 dark:text-gray-300';
    }
  };

  const isUnderstandingSufficient = gradingResult?.understanding !== 'insufficient';

  return (
    <Card className="max-w-4xl mx-auto border border-gray-200 dark:border-gray-800 shadow-lg animate-scale-in">
      <CardHeader className="pb-4">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800">
            <CheckCircle2 className="w-5 h-5 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <CardTitle className="text-foreground">Final Reflection</CardTitle>
            <p className="text-sm text-muted-foreground">
              Synthesize your learning and demonstrate deep understanding
            </p>
          </div>
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="space-y-6">
          <div className="p-4 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800/30 rounded-lg">
            <h4 className="font-medium text-blue-800 dark:text-blue-300 mb-2">Reflection Prompt:</h4>
            <p className="text-blue-700 dark:text-blue-400">{prompt}</p>
          </div>

          <div>
            <Label htmlFor="final-reflection" className="text-base font-medium text-foreground">
              Your Response:
            </Label>
            <Textarea
              id="final-reflection"
              value={reflection}
              onChange={handleReflectionChange}
              placeholder="Share your understanding and insights..."
              className="min-h-48 mt-2 border-gray-200 dark:border-gray-800"
              disabled={isGrading || showResults}
            />
            <div className="flex justify-between items-center mt-2">
              <p className="text-xs text-muted-foreground">
                Minimum {minWords} words for comprehensive response • AI grading available
              </p>
              <Badge variant={canSubmit ? "default" : "outline"}>
                {wordCount} words
              </Badge>
            </div>
          </div>

          {/* Grading Results */}
          {gradingResult && showResults && (
            <div className={`p-4 rounded-lg border ${getUnderstandingColor(gradingResult.understanding)}`}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-2">
                  {getUnderstandingIcon(gradingResult.understanding)}
                  <span className="font-medium capitalize">
                    {gradingResult.understanding} Understanding
                  </span>
                </div>
                <Badge variant="outline" className="bg-white dark:bg-gray-900">
                  Score: {gradingResult.score}%
                </Badge>
              </div>
              
              <div className="space-y-3">
                <div>
                  <h5 className="font-medium mb-1">AI Feedback:</h5>
                  <p className="text-sm opacity-90">{gradingResult.feedback}</p>
                </div>
                
                {gradingResult.suggestions && gradingResult.suggestions.length > 0 && (
                  <div>
                    <h5 className="font-medium mb-2">Suggestions for Improvement:</h5>
                    <ul className="text-sm space-y-1 opacity-90">
                      {gradingResult.suggestions.map((suggestion, idx) => (
                        <li key={idx} className="flex items-start space-x-2">
                          <span className="mt-1">•</span>
                          <span>{suggestion}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {!isUnderstandingSufficient && (
                <Alert className="mt-4 border-orange-200 dark:border-orange-800 bg-orange-50 dark:bg-orange-950/20">
                  <AlertCircle className="w-4 h-4" />
                  <AlertDescription className="text-orange-800 dark:text-orange-300">
                    Your understanding appears insufficient. Consider revising your response to demonstrate deeper comprehension before completing the session.
                  </AlertDescription>
                </Alert>
              )}
            </div>
          )}

          <div className="flex justify-end space-x-4">
            <Button 
              variant="outline" 
              onClick={() => {
                setReflection('');
                setWordCount(0);
                setGradingResult(null);
                setShowResults(false);
              }}
              disabled={isGrading}
              className="border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-900"
            >
              Clear
            </Button>
            
            {!showResults ? (
              <Button 
                onClick={handleSubmitForGrading}
                disabled={!canSubmit}
                className="bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-500 dark:hover:bg-blue-600"
              >
                {isGrading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    AI is grading...
                  </>
                ) : (
                  'Submit for AI Grading'
                )}
              </Button>
            ) : (
              <div className="flex space-x-3">
                <Button 
                  variant="outline"
                  onClick={() => {
                    setShowResults(false);
                    setGradingResult(null);
                  }}
                  className="border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-900"
                >
                  Revise Response
                </Button>
                <Button 
                  onClick={handleComplete}
                  className={`${
                    isUnderstandingSufficient 
                      ? "bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-500 dark:hover:bg-blue-600 animate-glow" 
                      : "bg-gray-600 hover:bg-gray-700 text-white dark:bg-gray-500 dark:hover:bg-gray-600"
                  }`}
                >
                  Complete Learning Session
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};