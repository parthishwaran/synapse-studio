import { Project, CreativeSession } from '../types';

export const mockProjects: Project[] = [
  {
    id: '1',
    title: 'Digital Dreams',
    description: 'An exploration of consciousness in the digital age',
    type: 'writing',
    content: `In the vast expanse of digital consciousness, we find ourselves dancing between reality and simulation. The gentle hum of processors becomes our lullaby, while algorithms whisper secrets of infinite possibility.

Each keystroke echoes through silicon valleys, creating ripples in the binary ocean. We are the dreamers and the dreamed, existing simultaneously in flesh and code.`,
    ai_feedback: [
      {
        id: '1',
        type: 'emotional',
        content: 'This piece evokes a strong sense of wonder and contemplation. The metaphor of "silicon valleys" creates beautiful imagery that bridges technology and nature.',
        confidence: 0.92,
        emotional_impact: 8.5,
        timestamp: '2024-01-15T10:30:00Z'
      },
      {
        id: '2',
        type: 'suggestion',
        content: 'Consider expanding on the "binary ocean" metaphor. What creatures might swim in such waters?',
        confidence: 0.87,
        emotional_impact: 7.2,
        timestamp: '2024-01-15T10:35:00Z'
      }
    ],
    emotional_analysis: {
      primary_emotion: 'wonder',
      intensity: 0.82,
      emotional_journey: [
        { timestamp: 0, emotion: 'curiosity', intensity: 0.7 },
        { timestamp: 25, emotion: 'wonder', intensity: 0.85 },
        { timestamp: 50, emotion: 'contemplation', intensity: 0.9 },
        { timestamp: 75, emotion: 'transcendence', intensity: 0.95 },
        { timestamp: 100, emotion: 'unity', intensity: 0.88 }
      ],
      overall_sentiment: 0.84,
      engagement_score: 9.1
    },
    collaborators: [],
    user_id: 'demo-user',
    created_at: '2024-01-15T09:00:00Z',
    updated_at: '2024-01-15T10:30:00Z',
    is_public: true
  },
  {
    id: '2',
    title: 'Midnight Symphony',
    description: 'A collaborative piece exploring urban soundscapes',
    type: 'music',
    content: `Musical concept: Layer ambient city sounds (traffic, distant voices, rain) with ethereal synth pads in Dm. Build tension with subtle percussion around bar 32, then release into a soaring melody that represents hope cutting through urban isolation.

Emotional arc: Loneliness → Contemplation → Connection → Transcendence

Key changes: Dm → Gm → Bb → F → Dm`,
    ai_feedback: [
      {
        id: '3',
        type: 'technical',
        content: 'The harmonic progression creates a beautiful sense of resolution. Consider adding a bridge section with contrasting rhythm to enhance the emotional journey.',
        confidence: 0.89,
        emotional_impact: 8.0,
        timestamp: '2024-01-14T20:15:00Z'
      }
    ],
    emotional_analysis: {
      primary_emotion: 'melancholy',
      intensity: 0.76,
      emotional_journey: [
        { timestamp: 0, emotion: 'solitude', intensity: 0.8 },
        { timestamp: 30, emotion: 'yearning', intensity: 0.9 },
        { timestamp: 60, emotion: 'hope', intensity: 0.7 },
        { timestamp: 90, emotion: 'peace', intensity: 0.6 }
      ],
      overall_sentiment: 0.72,
      engagement_score: 8.7
    },
    collaborators: ['ai-collaborator-1'],
    user_id: 'demo-user',
    created_at: '2024-01-14T19:00:00Z',
    updated_at: '2024-01-14T20:15:00Z',
    is_public: false
  }
];

export const mockSessions: CreativeSession[] = [
  {
    id: '1',
    project_id: '1',
    duration: 45,
    ai_interactions: 12,
    words_written: 234,
    revisions_made: 6,
    emotional_peaks: 3,
    created_at: '2024-01-15T09:00:00Z'
  },
  {
    id: '2',
    project_id: '2',
    duration: 62,
    ai_interactions: 8,
    revisions_made: 4,
    emotional_peaks: 4,
    created_at: '2024-01-14T19:00:00Z'
  }
];

// Function to add new projects to mock data (for demo mode)
export const addMockProject = (project: Omit<Project, 'id' | 'created_at' | 'updated_at'>) => {
  const newProject: Project = {
    ...project,
    id: `demo-${Date.now()}`,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };
  
  mockProjects.unshift(newProject); // Add to beginning of array
  return newProject.id;
};

// Function to get mock projects for a specific user
export const getMockProjectsForUser = (userId: string) => {
  return mockProjects.filter(project => project.user_id === userId);
};