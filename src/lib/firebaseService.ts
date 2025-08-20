import { 
  collection, 
  doc, 
  addDoc, 
  updateDoc, 
  getDocs, 
  getDoc, 
  query, 
  where, 
  orderBy, 
  limit,
  Timestamp 
} from 'firebase/firestore';
import { db, isDemo } from './firebase';
import { Project, CreativeSession, AIFeedback } from '../types';
import { mockProjects, mockSessions, addMockProject } from './mockData';

interface UserAnalytics {
  totalProjects: number;
  totalSessions: number;
  averageEngagement: number;
  creativityScore: number;
  weeklyGrowth: number;
}

export class FirebaseService {
  // Projects
  static async createProject(projectData: Omit<Project, 'id' | 'created_at' | 'updated_at'>): Promise<string> {
    if (isDemo) {
      // In demo mode, add to mock data
      return addMockProject(projectData);
    }

    const docRef = await addDoc(collection(db, 'projects'), {
      ...projectData,
      created_at: Timestamp.now(),
      updated_at: Timestamp.now(),
    });
    return docRef.id;
  }

  static async updateProject(projectId: string, updates: Partial<Project>): Promise<void> {
    if (isDemo) {
      // In demo mode, update the mock data
      const projectIndex = mockProjects.findIndex(p => p.id === projectId);
      if (projectIndex !== -1) {
        mockProjects[projectIndex] = {
          ...mockProjects[projectIndex],
          ...updates,
          updated_at: new Date().toISOString(),
        };
      }
      return;
    }

    const projectRef = doc(db, 'projects', projectId);
    await updateDoc(projectRef, {
      ...updates,
      updated_at: Timestamp.now(),
    });
  }

  static async getUserProjects(userId: string): Promise<Project[]> {
    if (isDemo) {
      return mockProjects;
    }

    const q = query(
      collection(db, 'projects'),
      where('user_id', '==', userId),
      orderBy('updated_at', 'desc')
    );
    
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      created_at: doc.data().created_at?.toDate?.()?.toISOString() || doc.data().created_at,
      updated_at: doc.data().updated_at?.toDate?.()?.toISOString() || doc.data().updated_at,
    })) as Project[];
  }

  static async getProject(projectId: string): Promise<Project | null> {
    if (isDemo) {
      return mockProjects.find(p => p.id === projectId) || null;
    }

    const docRef = doc(db, 'projects', projectId);
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      const data = docSnap.data();
      return {
        id: docSnap.id,
        ...data,
        created_at: data.created_at?.toDate?.()?.toISOString() || data.created_at,
        updated_at: data.updated_at?.toDate?.()?.toISOString() || data.updated_at,
      } as Project;
    }
    
    return null;
  }

  // Creative Sessions
  static async createSession(sessionData: Omit<CreativeSession, 'id' | 'created_at'>): Promise<string> {
    if (isDemo) {
      return 'demo-session-' + Date.now();
    }

    const docRef = await addDoc(collection(db, 'creative_sessions'), {
      ...sessionData,
      created_at: Timestamp.now(),
    });
    return docRef.id;
  }

  static async getUserSessions(userId: string, limitCount: number = 10): Promise<CreativeSession[]> {
    if (isDemo) {
      return mockSessions;
    }

    const q = query(
      collection(db, 'creative_sessions'),
      where('user_id', '==', userId),
      orderBy('created_at', 'desc'),
      limit(limitCount)
    );
    
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      created_at: doc.data().created_at?.toDate?.()?.toISOString() || doc.data().created_at,
    })) as CreativeSession[];
  }

  // AI Feedback
  static async addAIFeedback(projectId: string, feedback: Omit<AIFeedback, 'id'>): Promise<string> {
    if (isDemo) {
      return 'demo-feedback-' + Date.now();
    }

    const docRef = await addDoc(collection(db, 'ai_feedback'), {
      ...feedback,
      project_id: projectId,
      timestamp: Timestamp.now(),
    });
    return docRef.id;
  }

  static async getProjectFeedback(projectId: string): Promise<AIFeedback[]> {
    if (isDemo) {
      const project = mockProjects.find(p => p.id === projectId);
      return project?.ai_feedback || [];
    }

    const q = query(
      collection(db, 'ai_feedback'),
      where('project_id', '==', projectId),
      orderBy('timestamp', 'desc')
    );
    
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      timestamp: doc.data().timestamp?.toDate?.()?.toISOString() || doc.data().timestamp,
    })) as AIFeedback[];
  }

  // Analytics
  static async getUserAnalytics(userId: string): Promise<UserAnalytics> {
    if (isDemo) {
      return {
        totalProjects: mockProjects.length,
        totalSessions: mockSessions.length,
        averageEngagement: 8.7,
        creativityScore: 9.2,
        weeklyGrowth: 0.23,
      };
    }

    // Implement real analytics queries
    const [projects, sessions] = await Promise.all([
      this.getUserProjects(userId),
      this.getUserSessions(userId, 100)
    ]);

    return {
      totalProjects: projects.length,
      totalSessions: sessions.length,
      averageEngagement: projects.reduce((acc, p) => acc + p.emotional_analysis.engagement_score, 0) / projects.length || 0,
      creativityScore: 8.5, // Calculate based on AI feedback
      weeklyGrowth: 0.15, // Calculate based on session data
    };
  }
}