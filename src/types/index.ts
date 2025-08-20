export interface User {
  id: string;
  email: string;
  name: string;
  avatar_url?: string;
  creative_focus: string[];
  created_at: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  type: 'writing' | 'music' | 'visual' | 'mixed';
  content: string;
  ai_feedback: AIFeedback[];
  emotional_analysis: EmotionalAnalysis;
  collaborators: string[];
  user_id: string;
  created_at: string;
  updated_at: string;
  is_public: boolean;
}

export interface AIFeedback {
  id: string;
  type: 'suggestion' | 'improvement' | 'emotional' | 'technical';
  content: string;
  confidence: number;
  emotional_impact: number;
  timestamp: string;
}

export interface EmotionalAnalysis {
  primary_emotion: string;
  intensity: number;
  emotional_journey: EmotionalPoint[];
  overall_sentiment: number;
  engagement_score: number;
}

export interface EmotionalPoint {
  timestamp: number;
  emotion: string;
  intensity: number;
  text_segment?: string;
}

export interface CreativeSession {
  id: string;
  project_id: string;
  duration: number;
  ai_interactions: number;
  words_written?: number;
  revisions_made: number;
  emotional_peaks: number;
  created_at: string;
}