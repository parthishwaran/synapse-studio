// Mock AI service for demo purposes

interface AIFeedback {
  id: string;
  type: 'suggestion';
  content: string;
  confidence: number;
  emotional_impact: number;
  timestamp: string;
}

interface EmotionalAnalysis {
  primary_emotion: string;
  intensity: number;
  overall_sentiment: number;
  engagement_score: number;
}

export class AIService {
  static async generateFeedback(content: string, type: 'writing' | 'music' | 'visual'): Promise<AIFeedback> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));
    
    const feedbackTemplates = {
      writing: [
        "This piece shows excellent emotional depth. Consider varying sentence length to create more rhythm.",
        "The imagery is vivid and engaging. You might explore contrasting elements to add complexity.",
        "Strong voice throughout. The metaphors create beautiful connections between concepts.",
        "The pacing feels natural. Consider adding a moment of reflection before the climax."
      ],
      music: [
        "The harmonic progression creates beautiful tension and release. Consider adding a countermelody.",
        "Excellent use of space and dynamics. The emotional arc is well-structured.",
        "The rhythm patterns support the mood perfectly. You might experiment with polyrhythms.",
        "Strong melodic development. Consider modal interchange for added color."
      ],
      visual: [
        "The composition creates strong visual flow. Color balance enhances the emotional impact.",
        "Excellent use of negative space. The focal points guide the eye naturally.",
        "The texture and lighting create compelling atmosphere. Consider adding subtle asymmetry.",
        "Strong conceptual foundation. The visual metaphors communicate effectively."
      ]
    };

    const template = feedbackTemplates[type];
    const feedback = template[Math.floor(Math.random() * template.length)];
    
    return {
      id: Date.now().toString(),
      type: 'suggestion',
      content: feedback,
      confidence: 0.85 + Math.random() * 0.15,
      emotional_impact: 7 + Math.random() * 3,
      timestamp: new Date().toISOString()
    };
  }

  static async analyzeEmotions(): Promise<EmotionalAnalysis> {
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const emotions = ['joy', 'sadness', 'wonder', 'excitement', 'contemplation', 'nostalgia', 'hope'];
    const primaryEmotion = emotions[Math.floor(Math.random() * emotions.length)];
    
    return {
      primary_emotion: primaryEmotion,
      intensity: 0.6 + Math.random() * 0.4,
      overall_sentiment: 0.5 + Math.random() * 0.5,
      engagement_score: 7 + Math.random() * 3
    };
  }

  static async generateSuggestion(): Promise<string> {
    await new Promise(resolve => setTimeout(resolve, 1200));
    
    const suggestions = [
      "Try exploring the opposite emotion to create contrast and depth.",
      "Consider adding sensory details to make this moment more vivid.",
      "What if you approached this from a different character's perspective?",
      "This could benefit from a metaphor that connects to nature or technology.",
      "Consider the rhythm and flow - where can you add pauses or acceleration?"
    ];
    
    return suggestions[Math.floor(Math.random() * suggestions.length)];
  }
}