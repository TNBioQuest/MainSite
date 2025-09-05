import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Textarea } from './ui/textarea';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';
import { Brain, Sparkles, ArrowRight, Atom, Microscope, Dna, Leaf } from 'lucide-react';

const diagnosticQuestions = [
  {
    id: 1,
    type: 'open',
    unit: 'Biochemistry',
    question: 'Describe what you know about the basic building blocks of life. What are atoms, molecules, and organic compounds?',
    placeholder: 'Share your understanding of atoms, molecules, and how they relate to living things...',
    icon: Atom
  },
  {
    id: 2,
    type: 'multiple',
    unit: 'Cells', 
    question: 'Which of the following best describes what all living things have in common?',
    options: [
      'They all need sunlight to survive',
      'They are all made up of one or more cells',
      'They all live in water environments',
      'They all reproduce the same way'
    ],
    correct: 1,
    icon: Microscope
  },
  {
    id: 3,
    type: 'open',
    unit: 'Genetics',
    question: 'What do you know about DNA and genes? How do you think traits are passed from parents to children?',
    placeholder: 'Explain your understanding of DNA, genes, and inheritance...',
    icon: Dna
  },
  {
    id: 4,
    type: 'multiple',
    unit: 'Plant & Animal Structures',
    question: 'How do plants make their own food?',
    options: [
      'They absorb nutrients from the soil through their roots',
      'They eat other smaller plants and animals',
      'They use sunlight, water, and carbon dioxide in photosynthesis',
      'They get food from decomposing materials in the ground'
    ],
    correct: 2,
    icon: Leaf
  },
  {
    id: 5,
    type: 'open',
    unit: 'General Biology',
    question: 'Think about the human body. How do you think different parts (like your heart, lungs, and stomach) work together to keep you alive?',
    placeholder: 'Describe how you think body systems work together...',
    icon: Brain
  }
];

const AIAnalysisAnimation = () => (
  <div className="flex items-center justify-center py-8">
    <div className="relative">
      <div className="w-32 h-32 rounded-full border-4 border-muted relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/20 animate-pulse" />
        <div className="absolute inset-4 rounded-full border-2 border-muted opacity-60">
          <div className="absolute inset-2 rounded-full border border-primary opacity-80 animate-spin" style={{animationDuration: '3s'}} />
        </div>
        <Brain className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 text-primary" />
      </div>
      <Sparkles className="absolute -top-2 -right-2 w-6 h-6 text-primary animate-bounce" />
      <Sparkles className="absolute -bottom-1 -left-1 w-4 h-4 text-primary animate-bounce" style={{animationDelay: '0.5s'}} />
      
      {/* Floating curriculum icons */}
      <Atom className="absolute -top-4 left-1/2 w-5 h-5 text-muted-foreground animate-bounce" style={{animationDelay: '0.2s'}} />
      <Microscope className="absolute -right-4 top-1/2 w-5 h-5 text-muted-foreground animate-bounce" style={{animationDelay: '0.7s'}} />
      <Dna className="absolute -bottom-4 left-1/2 w-5 h-5 text-muted-foreground animate-bounce" style={{animationDelay: '1.2s'}} />
      <Leaf className="absolute -left-4 top-1/2 w-5 h-5 text-muted-foreground animate-bounce" style={{animationDelay: '1.7s'}} />
    </div>
  </div>
);

export default function DiagnosticTest() {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const progress = ((currentQuestion + 1) / diagnosticQuestions.length) * 100;

  const handleAnswer = (value) => {
    setAnswers({ ...answers, [diagnosticQuestions[currentQuestion].id]: value });
  };

  const handleNext = () => {
    if (currentQuestion < diagnosticQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setIsAnalyzing(true);
      setTimeout(() => {
        setIsAnalyzing(false);
        setIsComplete(true);
      }, 4000);
    }
  };

  const handleComplete = () => {
    navigate('/knowledge-map');
  };

  if (isAnalyzing) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl">
          <CardContent className="p-8 text-center">
            <AIAnalysisAnimation />
            <h2 className="text-2xl mb-4">Analyzing Your BioQuest Knowledge</h2>
            <p className="text-muted-foreground mb-6">
              Our AI is processing your responses to create your personalized curriculum map...
            </p>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>• 🧬 Evaluating biochemistry understanding</p>
              <p>• 🔬 Assessing cell biology knowledge</p>
              <p>• 🧬 Mapping genetics comprehension</p>
              <p>• 🌱 Analyzing plant & animal structure familiarity</p>
              <p>• 🎯 Creating your adaptive learning pathway</p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (isComplete) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4">
        <Card className="w-full max-w-2xl">
          <CardContent className="p-8 text-center">
            <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
              <Brain className="w-12 h-12 text-primary-foreground" />
            </div>
            <h2 className="text-2xl mb-4">BioQuest Assessment Complete!</h2>
            <p className="text-muted-foreground mb-4">
              Your personalized knowledge map is ready, showing your progress across all four curriculum units:
            </p>
            <div className="grid grid-cols-2 gap-4 mb-8 text-sm">
              <div className="flex items-center space-x-2 p-3 bg-muted rounded-lg">
                <Atom className="w-5 h-5" />
                <span>Unit 1: Biochemistry</span>
              </div>
              <div className="flex items-center space-x-2 p-3 bg-muted rounded-lg">
                <Microscope className="w-5 h-5" />
                <span>Unit 2: Cells</span>
              </div>
              <div className="flex items-center space-x-2 p-3 bg-muted rounded-lg">
                <Dna className="w-5 h-5" />
                <span>Unit 3: Genetics</span>
              </div>
              <div className="flex items-center space-x-2 p-3 bg-muted rounded-lg">
                <Leaf className="w-5 h-5" />
                <span>Unit 4: Structures</span>
              </div>
            </div>
            <Button onClick={handleComplete}>
              Start Your BioQuest Journey
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const question = diagnosticQuestions[currentQuestion];
  const currentAnswer = answers[question.id] || '';
  const QuestionIcon = question.icon;

  return (
    <div className="min-h-screen flex p-4">
      <div className="w-full max-w-6xl mx-auto flex gap-8">
        {/* Left Panel - Instructions and Progress */}
        <div className="w-1/3 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Brain className="w-5 h-5" />
                <span>BioQuest Assessment</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <div className="flex justify-between text-sm text-muted-foreground mb-2">
                  <span>Progress</span>
                  <span>{currentQuestion + 1} of {diagnosticQuestions.length}</span>
                </div>
                <Progress value={progress} className="h-3" />
              </div>
              
              <div className="space-y-4 text-sm text-muted-foreground">
                <p>
                  <strong>Welcome to BioQuest!</strong> This assessment will help us understand 
                  your current knowledge across our four main curriculum units.
                </p>
                <div className="space-y-2">
                  <p>• Share what you already know</p>
                  <p>• No wrong answers - be honest</p>
                  <p>• Take your time to think</p>
                  <p>• We'll create your personalized path</p>
                </div>
              </div>

              {/* Unit Coverage */}
              <div className="space-y-3">
                <p className="text-sm font-medium">Curriculum Units:</p>
                <div className="space-y-2">
                  {['Biochemistry', 'Cells', 'Genetics', 'Plant & Animal Structures'].map((unit, index) => (
                    <div key={unit} className="flex items-center space-x-2 text-xs">
                      <div className={`w-2 h-2 rounded-full ${
                        index <= currentQuestion ? 'bg-primary' : 'bg-muted'
                      }`} />
                      <span className="text-muted-foreground">{unit}</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Panel - Question Interface */}
        <div className="flex-1">
          <Card className="h-fit">
            <CardContent className="p-8">
              <div className="space-y-8">
                <div>
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="p-2 rounded-lg bg-muted">
                      <QuestionIcon className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="text-sm text-muted-foreground">
                        Question {currentQuestion + 1} • {question.unit}
                      </div>
                      <h2 className="text-xl leading-relaxed">
                        {question.question}
                      </h2>
                    </div>
                  </div>
                </div>

                {question.type === 'open' ? (
                  <div className="space-y-4">
                    <Textarea
                      value={currentAnswer}
                      onChange={(e) => handleAnswer(e.target.value)}
                      placeholder={question.placeholder}
                      className="min-h-32"
                    />
                    <p className="text-xs text-muted-foreground">
                      💡 Tip: Even if you're not sure, share your best understanding. This helps us personalize your learning!
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <RadioGroup value={currentAnswer} onValueChange={handleAnswer}>
                      {question.options.map((option, index) => (
                        <div key={index} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-muted transition-colors">
                          <RadioGroupItem value={option} id={`option-${index}`} className="mt-1" />
                          <Label htmlFor={`option-${index}`} className="flex-1 leading-relaxed cursor-pointer">
                            {option}
                          </Label>
                        </div>
                      ))}
                    </RadioGroup>
                    <p className="text-xs text-muted-foreground">
                      💡 Choose the answer that best matches your current understanding.
                    </p>
                  </div>
                )}

                <div className="flex justify-end">
                  <Button
                    onClick={handleNext}
                    disabled={!currentAnswer.trim()}
                  >
                    {currentQuestion === diagnosticQuestions.length - 1 ? 'Complete Assessment' : 'Next Question'}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}