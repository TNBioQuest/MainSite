import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Button } from '../ui/button';
import { Progress } from '../ui/progress';
import { Badge } from '../ui/badge';
import { Alert, AlertDescription } from '../ui/alert';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Label } from '../ui/label';
import { ImageWithFallback } from '../figma/ImageWithFallback';
import { 
  Play, 
  Pause, 
  Volume2, 
  Clock,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Maximize,
  Settings
} from 'lucide-react';
import exampleImage from 'figma:asset/ea53ead22e7f4ac4bf04073a4d63215acb575b6e.png';

interface InteractiveVideoProps {
  videoData: {
    title: string;
    duration: number;
    thumbnail: string;
    attentionChecks: Array<{
      time: number;
      question: string;
      options: string[];
      correct: number;
    }>;
  };
  onComplete: () => void;
  onAttentionCheck: (time: number, correct: boolean) => void;
}

export const InteractiveVideo: React.FC<InteractiveVideoProps> = ({ 
  videoData, 
  onComplete, 
  onAttentionCheck 
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [showAttentionCheck, setShowAttentionCheck] = useState(false);
  const [currentCheck, setCurrentCheck] = useState(null);
  const [attentionCheckResults, setAttentionCheckResults] = useState({});
  const [canSkip, setCanSkip] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setCurrentTime(prev => {
        const newTime = prev + 1;
        
        // Check for attention checks
        const check = videoData.attentionChecks.find(
          check => check.time === newTime && !attentionCheckResults[check.time]
        );
        
        if (check) {
          setIsPlaying(false);
          setCurrentCheck(check);
          setShowAttentionCheck(true);
          setSelectedAnswer(null);
        }
        
        // Complete video
        if (newTime >= videoData.duration) {
          setIsPlaying(false);
          setCanSkip(true);
          onComplete();
          return videoData.duration;
        }
        
        return newTime;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isPlaying, videoData, attentionCheckResults, onComplete]);

  const handleAttentionAnswer = (answerIndex: number) => {
    const isCorrect = answerIndex === currentCheck.correct;
    setAttentionCheckResults(prev => ({
      ...prev,
      [currentCheck.time]: { answer: answerIndex, correct: isCorrect }
    }));
    
    onAttentionCheck(currentCheck.time, isCorrect);
    
    // Small delay to show result, then continue
    setTimeout(() => {
      setShowAttentionCheck(false);
      setCurrentCheck(null);
      setSelectedAnswer(null);
      setIsPlaying(true);
    }, 1500);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getCurrentCheckIndex = () => {
    return videoData.attentionChecks.findIndex(check => check.time === currentCheck?.time) + 1;
  };

  // Get topic-specific thumbnail
  const getTopicThumbnail = () => {
    const title = videoData.title.toLowerCase();
    if (title.includes('cellular') || title.includes('respiration') || title.includes('mitochondria')) {
      return 'https://images.unsplash.com/photo-1628595351029-c2bf17511435?w=1600&h=800&fit=crop&q=80';
    } else if (title.includes('photosynthesis') || title.includes('plant') || title.includes('chlorophyll')) {
      return 'https://images.unsplash.com/photo-1574263867128-a3d5c1b1deaa?w=1600&h=800&fit=crop&q=80';
    } else if (title.includes('dna') || title.includes('gene') || title.includes('genetic')) {
      return 'https://images.unsplash.com/photo-1453728013993-6d66e9c9123a?w=1600&h=800&fit=crop&q=80';
    } else if (title.includes('cell') && title.includes('theory')) {
      return 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=1600&h=800&fit=crop&q=80';
    } else if (title.includes('enzyme')) {
      return 'https://images.unsplash.com/photo-1576086213369-97a306d36557?w=1600&h=800&fit=crop&q=80';
    }
    return videoData.thumbnail;
  };

  return (
    <div className="w-full max-w-7xl mx-auto space-y-8">
      {/* Enhanced Video Card with 2:1 Aspect Ratio */}
      <Card className="border-0 shadow-2xl bg-gradient-to-br from-white to-gray-50 dark:from-gray-900 dark:to-gray-800 animate-scale-in overflow-hidden">
        <CardHeader className="pb-4 bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-950/30 dark:to-blue-900/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg">
                <Play className="w-6 h-6 text-white" />
              </div>
              <div>
                <CardTitle className="text-xl text-foreground">{videoData.title}</CardTitle>
                <p className="text-sm text-muted-foreground">
                  Interactive Learning Video • {formatTime(videoData.duration)} • Watch completely to proceed
                </p>
              </div>
            </div>
            {canSkip && (
              <Badge className="bg-green-100 text-green-700 dark:bg-green-950/30 dark:text-green-300 px-4 py-2">
                ✓ Completed Successfully
              </Badge>
            )}
          </div>
        </CardHeader>
        
        <CardContent className="p-0">
          <div className="relative">
            {/* Large 2:1 Aspect Ratio Video Player */}
            <div className="relative w-full aspect-[2/1] bg-gradient-to-br from-blue-900 via-blue-800 to-blue-700 overflow-hidden">
              {/* Topic-specific background image */}
              <ImageWithFallback 
                src={getTopicThumbnail()}
                alt={videoData.title}
                className="w-full h-full object-cover"
              />
              
              {/* Enhanced gradient overlay for better readability */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/40" />
              
              {/* Scientific visualization overlay */}
              <div className="absolute inset-0 opacity-20">
                <div className="w-full h-full bg-gradient-to-br from-blue-500/30 via-transparent to-blue-300/20" />
                {/* Floating particles for scientific feel */}
                <div className="absolute top-1/4 left-1/4 w-3 h-3 bg-blue-400/40 rounded-full animate-float" />
                <div className="absolute bottom-1/3 right-1/4 w-2 h-2 bg-blue-300/50 rounded-full animate-float" style={{animationDelay: '1s'}} />
                <div className="absolute top-2/3 left-3/4 w-1.5 h-1.5 bg-blue-500/30 rounded-full animate-float" style={{animationDelay: '2s'}} />
              </div>
              
              {/* Large Central Play/Pause Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <Button
                  size="lg"
                  className="rounded-full w-24 h-24 bg-white/95 text-gray-800 hover:bg-white shadow-2xl animate-scale-in border-4 border-white/60 backdrop-blur-sm transition-all duration-300 hover:scale-105"
                  onClick={() => setIsPlaying(!isPlaying)}
                  disabled={showAttentionCheck}
                >
                  {isPlaying ? <Pause className="w-12 h-12" /> : <Play className="w-12 h-12 ml-1" />}
                </Button>
              </div>
              
              {/* Enhanced Progress Bar */}
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="flex items-center space-x-4 text-white">
                  <span className="text-lg font-medium bg-black/40 px-3 py-1 rounded-full backdrop-blur-sm">
                    {formatTime(currentTime)}
                  </span>
                  <div className="flex-1 bg-black/40 rounded-full h-3 backdrop-blur-sm border border-white/20">
                    <div 
                      className="bg-gradient-to-r from-blue-400 to-blue-500 h-3 rounded-full transition-all duration-500 shadow-lg" 
                      style={{width: `${(currentTime / videoData.duration) * 100}%`}}
                    />
                  </div>
                  <span className="text-lg font-medium bg-black/40 px-3 py-1 rounded-full backdrop-blur-sm">
                    {formatTime(videoData.duration)}
                  </span>
                  <div className="flex items-center space-x-2 bg-black/40 px-3 py-1 rounded-full backdrop-blur-sm">
                    <Volume2 className="w-5 h-5" />
                    <Settings className="w-5 h-5" />
                    <Maximize className="w-5 h-5" />
                  </div>
                </div>
              </div>
              
              {/* Enhanced Attention Check Markers */}
              <div className="absolute top-6 left-6 right-6 flex justify-between">
                {videoData.attentionChecks.map((check, index) => (
                  <div
                    key={check.time}
                    className={`relative w-4 h-4 rounded-full border-3 border-white/60 backdrop-blur-sm transition-all duration-300 ${
                      attentionCheckResults[check.time]?.correct 
                        ? 'bg-green-500 shadow-lg shadow-green-500/40' 
                        : attentionCheckResults[check.time] 
                        ? 'bg-red-500 shadow-lg shadow-red-500/40' 
                        : 'bg-yellow-500 animate-pulse shadow-lg shadow-yellow-500/40'
                    }`}
                    title={`Attention check ${index + 1} at ${formatTime(check.time)}`}
                  >
                    {attentionCheckResults[check.time]?.correct && (
                      <CheckCircle2 className="absolute inset-0 w-full h-full text-white" />
                    )}
                  </div>
                ))}
              </div>
              
              {/* Video Title Overlay */}
              <div className="absolute top-6 left-6">
                <div className="bg-black/50 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/20">
                  <h3 className="text-white font-medium text-lg">{videoData.title}</h3>
                </div>
              </div>
            </div>

            {/* Enhanced Progress Summary */}
            <div className="p-6 bg-gradient-to-r from-gray-50 to-blue-50 dark:from-gray-800 dark:to-blue-900/20">
              <div className="flex items-center justify-between text-sm mb-4">
                <div className="flex items-center space-x-6">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                    <span className="font-medium">Progress: {Math.round((currentTime / videoData.duration) * 100)}%</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-green-500" />
                    <span className="font-medium">Checks: {Object.keys(attentionCheckResults).length}/{videoData.attentionChecks.length}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2 text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  <span className="font-medium">{formatTime(videoData.duration - currentTime)} remaining</span>
                </div>
              </div>

              {/* Visual Progress Bar */}
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-4">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full transition-all duration-500" 
                  style={{width: `${(currentTime / videoData.duration) * 100}%`}}
                />
              </div>

              {/* Enhanced Skip Prevention Notice */}
              {!canSkip && (
                <Alert className="border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-950/20">
                  <AlertTriangle className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  <AlertDescription className="text-blue-800 dark:text-blue-300">
                    <strong>Active Learning Required:</strong> This video contains essential foundational concepts. 
                    Complete viewing and answer all attention checks to unlock the next phase.
                  </AlertDescription>
                </Alert>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Enhanced Attention Check Modal */}
      {showAttentionCheck && currentCheck && (
        <Card className="border-0 shadow-2xl animate-scale-in bg-white dark:bg-gray-900">
          <CardHeader className="bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-950/30 dark:to-red-900/30 border-b border-gray-200 dark:border-gray-800">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="p-3 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl shadow-lg animate-pulse">
                  <AlertTriangle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <CardTitle className="text-xl text-foreground">⚡ Attention Check</CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Question {getCurrentCheckIndex()} of {videoData.attentionChecks.length} • Stay focused to continue
                  </p>
                </div>
              </div>
              <Badge variant="outline" className="bg-white dark:bg-gray-900 px-3 py-1 text-sm">
                {formatTime(currentCheck.time)}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="p-8">
            <div className="space-y-8">
              <h3 className="text-xl font-medium text-foreground leading-relaxed">
                {currentCheck.question}
              </h3>
              
              <RadioGroup 
                value={selectedAnswer?.toString()} 
                onValueChange={(value) => setSelectedAnswer(parseInt(value))}
                className="space-y-4"
              >
                {currentCheck.options.map((option, index) => (
                  <div key={index} className="group">
                    <div className="flex items-center space-x-4 p-5 rounded-xl border-2 border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600 hover:bg-blue-50 dark:hover:bg-blue-950/20 transition-all duration-200 cursor-pointer">
                      <RadioGroupItem value={index.toString()} id={`attention-option-${index}`} className="scale-125" />
                      <Label htmlFor={`attention-option-${index}`} className="flex-1 cursor-pointer font-medium text-base leading-relaxed">
                        {option}
                      </Label>
                      {selectedAnswer === index && (
                        <div className="flex items-center">
                          {index === currentCheck.correct ? (
                            <CheckCircle2 className="w-6 h-6 text-green-500 animate-scale-in" />
                          ) : (
                            <XCircle className="w-6 h-6 text-red-500 animate-scale-in" />
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </RadioGroup>

              {selectedAnswer !== null && (
                <div className={`p-6 rounded-xl border-2 animate-scale-in ${
                  selectedAnswer === currentCheck.correct
                    ? 'bg-green-50 border-green-200 dark:bg-green-950/20 dark:border-green-800/30'
                    : 'bg-red-50 border-red-200 dark:bg-red-950/20 dark:border-red-800/30'
                }`}>
                  <p className={`font-medium text-base ${
                    selectedAnswer === currentCheck.correct
                      ? 'text-green-800 dark:text-green-300'
                      : 'text-red-800 dark:text-red-300'
                  }`}>
                    {selectedAnswer === currentCheck.correct 
                      ? '✓ Excellent! You\'re staying focused and engaged with the material.'
                      : `✗ Not quite right. The correct answer is: ${currentCheck.options[currentCheck.correct]}`
                    }
                  </p>
                </div>
              )}

              <Button 
                onClick={() => selectedAnswer !== null && handleAttentionAnswer(selectedAnswer)}
                disabled={selectedAnswer === null}
                className="w-full py-4 text-lg bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white dark:from-blue-500 dark:to-blue-600 dark:hover:from-blue-600 dark:hover:to-blue-700 shadow-lg transition-all duration-200"
              >
                {selectedAnswer === null ? 'Select an answer to continue' : 'Continue Video →'}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};