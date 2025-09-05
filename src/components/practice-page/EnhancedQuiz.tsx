import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Progress } from '../ui/progress';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Alert, AlertDescription } from '../ui/alert';
import { 
  Brain,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Loader2,
  Star,
  AlertCircle,
  ThumbsUp
} from 'lucide-react';
import { chatGPTService, ChatGPTResponse } from '../../services/chatgpt';

interface QuizQuestion {
  question: string;
  options: string[];
  correct: number;
  followUp: string;
  topic?: string;
}

interface EnhancedQuizProps {
  quizData: QuizQuestion[];
  onComplete: () => void;
}

interface GradedResponse {
  response: string;
  grading: ChatGPTResponse;
}

export const EnhancedQuiz: React.FC<EnhancedQuizProps> = ({ quizData, onComplete }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [showFollowUp, setShowFollowUp] = useState(false);
  const [followUpAnswers, setFollowUpAnswers] = useState<Record<number, string>>({});
  const [gradedResponses, setGradedResponses] = useState<Record<number, GradedResponse>>({});
  const [isGrading, setIsGrading] = useState(false);
  const [currentFollowUpText, setCurrentFollowUpText] = useState('');
  const [quizComplete, setQuizComplete] = useState(false);

  const handleAnswer = (answerIndex: number) => {
    const newAnswers = { ...answers, [currentQuestion]: answerIndex };
    setAnswers(newAnswers);

    const isCorrect = answerIndex === quizData[currentQuestion].correct;
    
    if (isCorrect) {
      setShowFollowUp(true);
    } else {
      // Move to next question if incorrect
      if (currentQuestion < quizData.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        setQuizComplete(true);
      }
    }
  };

  const handleFollowUpSubmit = async (answer: string) => {
    setIsGrading(true);
    
    try {
      // Grade the response using ChatGPT
      const currentQ = quizData[currentQuestion];
      const grading = await chatGPTService.gradeResponse({
        topic: currentQ.topic || 'Biology',
        question: currentQ.followUp,
        studentResponse: answer,
        correctAnswer: currentQ.options[currentQ.correct],
        gradingCriteria: [
          'Demonstrates understanding of biological concepts',
          'Uses appropriate scientific terminology',
          'Provides clear and logical explanation',
          'Shows depth of thinking'
        ]
      });

      // Store both the response and grading
      const newFollowUpAnswers = { ...followUpAnswers, [currentQuestion]: answer };
      const newGradedResponses = { ...gradedResponses, [currentQuestion]: { response: answer, grading } };
      
      setFollowUpAnswers(newFollowUpAnswers);
      setGradedResponses(newGradedResponses);
      setShowFollowUp(false);
      setCurrentFollowUpText('');

      if (currentQuestion < quizData.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        setQuizComplete(true);
      }
    } catch (error) {
      console.error('Error grading response:', error);
      // Continue anyway with ungraded response
      const newFollowUpAnswers = { ...followUpAnswers, [currentQuestion]: answer };
      setFollowUpAnswers(newFollowUpAnswers);
      setShowFollowUp(false);
      setCurrentFollowUpText('');

      if (currentQuestion < quizData.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        setQuizComplete(true);
      }
    } finally {
      setIsGrading(false);
    }
  };

  const currentQ = quizData[currentQuestion];
  const selectedAnswer = answers[currentQuestion];
  const isCorrect = selectedAnswer === currentQ?.correct;

  const getUnderstandingIcon = (understanding: string) => {
    switch (understanding) {
      case 'excellent': return <Star className="w-4 h-4 text-yellow-500" />;
      case 'good': return <ThumbsUp className="w-4 h-4 text-green-500" />;
      case 'sufficient': return <CheckCircle2 className="w-4 h-4 text-blue-500" />;
      case 'insufficient': return <AlertCircle className="w-4 h-4 text-red-500" />;
      default: return <CheckCircle2 className="w-4 h-4 text-gray-500" />;
    }
  };

  const getUnderstandingColor = (understanding: string) => {
    switch (understanding) {
      case 'excellent': return 'bg-yellow-50 border-yellow-200 dark:bg-yellow-950/20 dark:border-yellow-800/30';
      case 'good': return 'bg-green-50 border-green-200 dark:bg-green-950/20 dark:border-green-800/30';
      case 'sufficient': return 'bg-blue-50 border-blue-200 dark:bg-blue-950/20 dark:border-blue-800/30';
      case 'insufficient': return 'bg-red-50 border-red-200 dark:bg-red-950/20 dark:border-red-800/30';
      default: return 'bg-gray-50 border-gray-200 dark:bg-gray-950/20 dark:border-gray-800/30';
    }
  };

  if (quizComplete) {
    const correctCount = Object.entries(answers).filter(
      ([index, answer]) => answer === quizData[parseInt(index)].correct
    ).length;

    const totalResponses = Object.keys(gradedResponses).length;
    const avgScore = totalResponses > 0 
      ? Object.values(gradedResponses).reduce((sum, resp) => sum + resp.grading.score, 0) / totalResponses 
      : 0;

    return (
      <Card className="text-center border border-gray-200 dark:border-gray-800 shadow-lg animate-scale-in">
        <CardContent className="p-8">
          <div className="w-16 h-16 bg-blue-100 dark:bg-blue-950/30 rounded-full mx-auto mb-4 flex items-center justify-center border border-blue-200 dark:border-blue-800">
            <CheckCircle2 className="w-8 h-8 text-blue-600 dark:text-blue-400" />
          </div>
          <h3 className="text-xl font-bold mb-2 text-foreground">Quiz Complete!</h3>
          <p className="text-muted-foreground mb-4">
            You answered {correctCount} out of {quizData.length} questions correctly.
          </p>
          
          {totalResponses > 0 && (
            <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-800/30">
              <h4 className="font-medium text-blue-800 dark:text-blue-300 mb-2">AI Assessment Summary</h4>
              <div className="flex items-center justify-center space-x-4 text-sm">
                <div className="text-blue-700 dark:text-blue-400">
                  Average Score: <strong>{Math.round(avgScore)}%</strong>
                </div>
                <div className="text-blue-700 dark:text-blue-400">
                  Responses Graded: <strong>{totalResponses}</strong>
                </div>
              </div>
            </div>
          )}
          
          <div className="space-y-4 mb-6">
            <h4 className="font-medium text-left text-foreground">Your Follow-up Responses:</h4>
            {Object.entries(followUpAnswers).map(([questionIndex, answer]) => {
              const gradedResponse = gradedResponses[parseInt(questionIndex)];
              return (
                <div key={questionIndex} className="text-left">
                  <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800">
                    <p className="font-medium text-sm mb-2 text-foreground">
                      Q{parseInt(questionIndex) + 1}: {quizData[parseInt(questionIndex)].followUp}
                    </p>
                    <p className="text-sm text-muted-foreground mb-3">{answer}</p>
                    
                    {gradedResponse && (
                      <div className={`p-3 rounded-lg border ${getUnderstandingColor(gradedResponse.grading.understanding)}`}>
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            {getUnderstandingIcon(gradedResponse.grading.understanding)}
                            <span className="text-sm font-medium capitalize">
                              {gradedResponse.grading.understanding} Understanding
                            </span>
                          </div>
                          <Badge variant="outline" className="text-xs">
                            {gradedResponse.grading.score}%
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {gradedResponse.grading.feedback}
                        </p>
                        {gradedResponse.grading.suggestions && gradedResponse.grading.suggestions.length > 0 && (
                          <div className="mt-2">
                            <p className="text-xs font-medium text-muted-foreground mb-1">Suggestions:</p>
                            <ul className="text-xs text-muted-foreground space-y-1">
                              {gradedResponse.grading.suggestions.map((suggestion, idx) => (
                                <li key={idx} className="flex items-start space-x-1">
                                  <span>•</span>
                                  <span>{suggestion}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <Button 
            onClick={onComplete} 
            className="bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-500 dark:hover:bg-blue-600 animate-glow"
          >
            Continue to Final Reflection <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </CardContent>
      </Card>
    );
  }

  if (showFollowUp) {
    return (
      <Card className="border border-gray-200 dark:border-gray-800 shadow-lg animate-scale-in">
        <CardHeader className="pb-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800">
              <Brain className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <CardTitle className="text-foreground">Deeper Understanding</CardTitle>
              <p className="text-sm text-muted-foreground">
                Great job! Now explain your reasoning for AI-powered assessment.
              </p>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="p-4 bg-blue-50 dark:bg-blue-950/20 rounded-lg border border-blue-200 dark:border-blue-800/30">
              <p className="text-sm text-blue-800 dark:text-blue-300">
                ✓ Correct! You selected: <strong>{currentQ.options[selectedAnswer]}</strong>
              </p>
            </div>
            
            <div>
              <Label htmlFor="followup" className="text-base font-medium text-foreground">
                {currentQ.followUp}
              </Label>
              <Textarea
                id="followup"
                value={currentFollowUpText}
                onChange={(e) => setCurrentFollowUpText(e.target.value)}
                placeholder="Explain your understanding in detail..."
                className="min-h-32 mt-2 border-gray-200 dark:border-gray-800"
                disabled={isGrading}
              />
              <p className="text-xs text-muted-foreground mt-1">
                Minimum 50 characters for a thoughtful response. Your response will be graded by AI.
              </p>
            </div>
            
            <Button 
              onClick={() => handleFollowUpSubmit(currentFollowUpText)}
              disabled={currentFollowUpText.trim().length < 50 || isGrading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-500 dark:hover:bg-blue-600"
            >
              {isGrading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  AI is grading your response...
                </>
              ) : (
                'Submit for AI Grading'
              )}
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border border-gray-200 dark:border-gray-800 shadow-lg animate-fade-in">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800">
              <Brain className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <CardTitle className="text-foreground">Knowledge Check</CardTitle>
              <p className="text-sm text-muted-foreground">
                Answer correctly to unlock AI-graded follow-up questions
              </p>
            </div>
          </div>
          <Badge variant="outline">
            Question {currentQuestion + 1} of {quizData.length}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent>
        <div className="space-y-6">
          <div>
            <h3 className="text-lg font-medium mb-4 text-foreground">{currentQ.question}</h3>
            
            <RadioGroup 
              value={selectedAnswer?.toString()} 
              onValueChange={(value) => handleAnswer(parseInt(value))}
            >
              {currentQ.options.map((option, index) => (
                <div key={index} className="flex items-center space-x-2 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors border border-gray-200 dark:border-gray-800">
                  <RadioGroupItem value={index.toString()} id={`option-${index}`} />
                  <Label htmlFor={`option-${index}`} className="flex-1 cursor-pointer text-foreground">
                    {option}
                  </Label>
                  {selectedAnswer === index && (
                    <div className="flex items-center">
                      {isCorrect ? (
                        <CheckCircle2 className="w-5 h-5 text-blue-500" />
                      ) : (
                        <XCircle className="w-5 h-5 text-red-500" />
                      )}
                    </div>
                  )}
                </div>
              ))}
            </RadioGroup>
          </div>

          {selectedAnswer !== undefined && !isCorrect && (
            <Alert className="border-red-200 dark:border-red-800">
              <XCircle className="w-4 h-4" />
              <AlertDescription>
                That's not quite right. The correct answer is: <strong>{currentQ.options[currentQ.correct]}</strong>
              </AlertDescription>
            </Alert>
          )}

          <Progress value={((currentQuestion + (selectedAnswer !== undefined ? 1 : 0)) / quizData.length) * 100} />
        </div>
      </CardContent>
    </Card>
  );
};