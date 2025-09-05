interface ChatGPTResponse {
  score: number; // 0-100
  feedback: string;
  understanding: 'insufficient' | 'sufficient' | 'good' | 'excellent';
  suggestions?: string[];
}

interface GradingContext {
  topic: string;
  question: string;
  studentResponse: string;
  correctAnswer?: string;
  gradingCriteria?: string[];
}

class ChatGPTService {
  private apiKey: string;
  private baseUrl = 'https://api.openai.com/v1/chat/completions';

  constructor() {
    // Handle environment variables for different build systems
    // In browser environments, environment variables need to be exposed at build time
    this.apiKey = this.getApiKey();
  }

  private getApiKey(): string {
    // Try different ways to access environment variables
    let apiKey = '';
    
    // Check if running in Node.js environment (for build time)
    if (typeof process !== 'undefined' && process.env) {
      apiKey = process.env.OPENAI_API_KEY || process.env.REACT_APP_OPENAI_API_KEY || '';
    }
    
    // Check Vite environment variables
    if (typeof import.meta !== 'undefined' && import.meta.env) {
      apiKey = apiKey || import.meta.env.VITE_OPENAI_API_KEY || '';
    }
    
    // Check for window-based environment variables (if set globally)
    if (typeof window !== 'undefined' && (window as any).OPENAI_API_KEY) {
      apiKey = apiKey || (window as any).OPENAI_API_KEY;
    }
    
    // Fallback to placeholder
    return apiKey || 'YOUR_OPENAI_API_KEY_HERE';
  }

  async gradeResponse(context: GradingContext): Promise<ChatGPTResponse> {
    // If no API key is provided, return a mock response
    if (!this.apiKey || this.apiKey === 'YOUR_OPENAI_API_KEY_HERE') {
      return this.getMockResponse(context);
    }

    try {
      const prompt = this.buildGradingPrompt(context);
      
      const response = await fetch(this.baseUrl, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'gpt-4',
          messages: [
            {
              role: 'system',
              content: `You are an expert biology teacher grading student responses. Your goal is to assess understanding and provide constructive feedback. Always respond with valid JSON in this exact format:
{
  "score": 85,
  "feedback": "Your detailed feedback here",
  "understanding": "good",
  "suggestions": ["suggestion 1", "suggestion 2"]
}`
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          temperature: 0.3,
          max_tokens: 500
        })
      });

      if (!response.ok) {
        throw new Error(`API request failed: ${response.status}`);
      }

      const data = await response.json();
      const content = data.choices[0]?.message?.content;
      
      if (!content) {
        throw new Error('No response content from API');
      }

      // Parse the JSON response
      const gradingResult = JSON.parse(content);
      
      // Validate the response structure
      if (!this.isValidGradingResponse(gradingResult)) {
        throw new Error('Invalid response format from API');
      }

      return gradingResult;
    } catch (error) {
      console.error('ChatGPT API Error:', error);
      // Fall back to mock response on error
      return this.getMockResponse(context);
    }
  }

  private buildGradingPrompt(context: GradingContext): string {
    return `
Grade this biology student response on a scale of 0-100:

**Topic:** ${context.topic}
**Question:** ${context.question}
**Student Response:** ${context.studentResponse}
${context.correctAnswer ? `**Expected Answer:** ${context.correctAnswer}` : ''}

**Grading Criteria:**
1. Accuracy of biological concepts (30%)
2. Depth of understanding (25%)
3. Use of proper terminology (20%)
4. Clarity and organization (15%)
5. Critical thinking demonstrated (10%)

**Understanding Levels:**
- insufficient (0-59): Major gaps in understanding, incorrect concepts
- sufficient (60-74): Basic understanding with some gaps
- good (75-89): Solid understanding with minor gaps
- excellent (90-100): Comprehensive understanding, excellent application

Please provide:
1. A numerical score (0-100)
2. Detailed feedback explaining the grade
3. Understanding level classification
4. 2-3 specific suggestions for improvement

Respond only with valid JSON in the specified format.
    `.trim();
  }

  private isValidGradingResponse(response: any): response is ChatGPTResponse {
    return (
      typeof response === 'object' &&
      typeof response.score === 'number' &&
      typeof response.feedback === 'string' &&
      ['insufficient', 'sufficient', 'good', 'excellent'].includes(response.understanding) &&
      (response.suggestions === undefined || Array.isArray(response.suggestions))
    );
  }

  private getMockResponse(context: GradingContext): ChatGPTResponse {
    // Provide a realistic mock response based on response length and content
    const wordCount = context.studentResponse.trim().split(/\s+/).length;
    const hasKeyTerms = this.containsBiologyTerms(context.studentResponse, context.topic);
    
    let score = 70; // Base score
    let understanding: ChatGPTResponse['understanding'] = 'sufficient';
    
    // Adjust score based on response quality
    if (wordCount < 20) {
      score = 45;
      understanding = 'insufficient';
    } else if (wordCount >= 50 && hasKeyTerms) {
      score = 85;
      understanding = 'good';
    } else if (wordCount >= 100 && hasKeyTerms) {
      score = 92;
      understanding = 'excellent';
    }

    return {
      score,
      understanding,
      feedback: this.generateMockFeedback(score, understanding, wordCount, hasKeyTerms),
      suggestions: this.generateMockSuggestions(understanding)
    };
  }

  private containsBiologyTerms(response: string, topic: string): boolean {
    const commonBioTerms = [
      'cell', 'organism', 'protein', 'enzyme', 'DNA', 'RNA', 'gene', 'chromosome',
      'photosynthesis', 'respiration', 'mitosis', 'meiosis', 'evolution', 'adaptation',
      'membrane', 'nucleus', 'cytoplasm', 'tissue', 'organ', 'system', 'species',
      'ecosystem', 'population', 'community', 'metabolism', 'homeostasis'
    ];
    
    const lowerResponse = response.toLowerCase();
    return commonBioTerms.some(term => lowerResponse.includes(term.toLowerCase()));
  }

  private generateMockFeedback(score: number, understanding: string, wordCount: number, hasKeyTerms: boolean): string {
    const feedbacks = {
      insufficient: `Your response shows some effort but needs significant improvement. While you've provided ${wordCount} words, the response lacks depth in biological concepts and proper terminology. Focus on explaining the underlying biological processes more thoroughly.`,
      sufficient: `Your response demonstrates basic understanding of the concept. You've provided a ${wordCount}-word response that covers the main points${hasKeyTerms ? ' and uses some appropriate terminology' : ', but could benefit from more scientific vocabulary'}. Consider elaborating on the mechanisms involved.`,
      good: `Strong response! Your ${wordCount}-word explanation shows solid understanding of the biological concepts${hasKeyTerms ? ' with good use of scientific terminology' : ''}. You demonstrate clear thinking about the processes involved. Minor improvements could enhance your analysis further.`,
      excellent: `Excellent work! Your comprehensive ${wordCount}-word response demonstrates deep understanding of the biological concepts with sophisticated use of terminology. You show excellent critical thinking and make clear connections between different aspects of the topic.`
    };
    
    return feedbacks[understanding as keyof typeof feedbacks];
  }

  private generateMockSuggestions(understanding: string): string[] {
    const suggestions = {
      insufficient: [
        "Include more specific biological terminology in your explanation",
        "Elaborate on the underlying mechanisms and processes",
        "Provide concrete examples to support your points"
      ],
      sufficient: [
        "Expand on the molecular or cellular level processes",
        "Connect your explanation to broader biological principles",
        "Use more precise scientific vocabulary"
      ],
      good: [
        "Consider discussing exceptions or variations to the general pattern",
        "Relate the concept to real-world applications or examples",
        "Explore the evolutionary or ecological significance"
      ],
      excellent: [
        "Your understanding is comprehensive - consider exploring advanced applications",
        "Think about how this concept connects to current research",
        "Consider the implications for biotechnology or medicine"
      ]
    };
    
    return suggestions[understanding as keyof typeof suggestions] || suggestions.sufficient;
  }
}

export const chatGPTService = new ChatGPTService();
export type { ChatGPTResponse, GradingContext };