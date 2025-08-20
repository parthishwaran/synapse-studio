import React, { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileText, 
  Music, 
  Palette, 
  Sparkles, 
  Heart,
  Zap,
  Save,
  Share,
  MoreVertical,
  Plus,
  Edit3
} from 'lucide-react';
import { AIService } from '../../lib/aiService';
import toast from 'react-hot-toast';
import { FirebaseService } from '../../lib/firebaseService';
import { useAuth } from '../../hooks/useAuth';
import { Project } from '../../types';

type ProjectType = 'writing' | 'music' | 'visual';

interface AIResponse {
  feedback: string;
  suggestions: string[];
  emotionalAnalysis: {
    primary_emotion: string;
    intensity: number;
    sentiment: number;
  };
}

interface CreativeWorkspaceProps {
  editingProject?: Project | null;
  onClearEditing?: () => void;
}

const CreativeWorkspace: React.FC<CreativeWorkspaceProps> = ({ editingProject, onClearEditing }) => {
  const { user } = useAuth();
  const [projectType, setProjectType] = useState<ProjectType>('writing');
  const [projectTitle, setProjectTitle] = useState('');
  const [content, setContent] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiResponse, setAiResponse] = useState<AIResponse | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [currentProjectId, setCurrentProjectId] = useState<string | null>(null);

  const projectTypes = [
    { id: 'writing', label: 'Writing', icon: FileText, color: 'from-blue-500 to-cyan-500' },
    { id: 'music', label: 'Music', icon: Music, color: 'from-purple-500 to-pink-500' },
    { id: 'visual', label: 'Visual Art', icon: Palette, color: 'from-orange-500 to-red-500' },
  ] as const;

  const getPlaceholder = () => {
    switch (projectType) {
      case 'writing':
        return 'Start writing your story, poem, or any creative piece. The AI will provide real-time feedback and emotional analysis...';
      case 'music':
        return 'Describe your musical idea, chord progressions, melody, or paste lyrics. AI will help you develop the concept...';
      case 'visual':
        return 'Describe your visual concept, color palette, composition ideas, or artistic vision. Get creative feedback...';
    }
  };

  const handleAnalyze = async () => {
    if (!content.trim()) {
      toast.error('Please add some content to analyze');
      return;
    }

    setIsAnalyzing(true);
    try {
      const [feedback, analysis] = await Promise.all([
        AIService.generateFeedback(content, projectType),
        AIService.analyzeEmotions()
      ]);

      const suggestions = await Promise.all([
        AIService.generateSuggestion(),
        AIService.generateSuggestion(),
        AIService.generateSuggestion()
      ]);

      setAiResponse({
        feedback: feedback.content,
        suggestions,
        emotionalAnalysis: analysis
      });
      
      setShowFeedback(true);
      toast.success('AI analysis complete!');
    } catch {
      toast.error('Failed to analyze content');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleSave = async () => {
    if (!user || !content.trim()) {
      toast.error('Please add some content to save');
      return;
    }

    try {
      // Create project data
      const projectData = {
        title: projectTitle.trim() || `Untitled ${projectType} project`,
        description: content.substring(0, 100) + '...',
        type: projectType,
        content,
        ai_feedback: aiResponse ? [{
          id: Date.now().toString(),
          type: 'suggestion',
          content: aiResponse.feedback,
          confidence: 0.9,
          emotional_impact: aiResponse.emotionalAnalysis.intensity * 10,
          timestamp: new Date().toISOString()
        }] : [],
        emotional_analysis: aiResponse ? {
          primary_emotion: aiResponse.emotionalAnalysis.primary_emotion,
          intensity: aiResponse.emotionalAnalysis.intensity,
          emotional_journey: [],
          overall_sentiment: aiResponse.emotionalAnalysis.sentiment,
          engagement_score: aiResponse.emotionalAnalysis.intensity * 10
        } : {
          primary_emotion: 'neutral',
          intensity: 0.5,
          emotional_journey: [],
          overall_sentiment: 0.5,
          engagement_score: 5.0
        },
        collaborators: [],
        user_id: user.id,
        is_public: false
      };

      let projectId: string;
      
      if (isEditing && currentProjectId) {
        // Update existing project
        await FirebaseService.updateProject(currentProjectId, projectData);
        projectId = currentProjectId;
        toast.success('Project updated successfully!');
      } else {
        // Create new project
        projectId = await FirebaseService.createProject(projectData);
        toast.success('Project saved successfully!');
      }
      
      if (projectId) {
        // Clear the editor content after successful save
        setContent('');
        setProjectTitle('');
        setAiResponse(null);
        setShowFeedback(false);
        setIsEditing(false);
        setCurrentProjectId(null);
        
        // Dispatch custom event to notify other components that a project was saved
        window.dispatchEvent(new CustomEvent('projectSaved', { 
          detail: { projectId, projectType } 
        }));
        
        // Navigate to dashboard to see the updated project
        setTimeout(() => {
          // Find the navigation button and click it to go to dashboard
          const dashboardButton = document.querySelector('[data-tab="dashboard"]');
          if (dashboardButton) {
            (dashboardButton as HTMLElement).click();
          }
        }, 1500);
      }
    } catch (error) {
      console.error('Save error:', error);
      toast.error('Failed to save project');
    }
  };

  const handleShare = () => {
    toast.success('Project shared with the community!');
  };

  // Function to load a project for editing
  const loadProjectForEditing = useCallback((project: Project) => {
    setProjectType(project.type);
    setProjectTitle(project.title);
    setContent(project.content);
    setCurrentProjectId(project.id);
    setIsEditing(true);
    
    // Load existing AI feedback if available
    if (project.ai_feedback && project.ai_feedback.length > 0) {
      const latestFeedback = project.ai_feedback[0];
      setAiResponse({
        feedback: latestFeedback.content,
        suggestions: project.ai_feedback.map(f => f.content),
        emotionalAnalysis: {
          primary_emotion: project.emotional_analysis.primary_emotion,
          intensity: project.emotional_analysis.intensity,
          sentiment: project.emotional_analysis.overall_sentiment
        }
      });
      setShowFeedback(true);
    }
    
    toast.success(`Editing: ${project.title}`);
  }, []);

  // Function to clear editor and start new project
  const startNewProject = useCallback(() => {
    setProjectType('writing');
    setProjectTitle('');
    setContent('');
    setCurrentProjectId(null);
    setIsEditing(false);
    setAiResponse(null);
    setShowFeedback(false);
    onClearEditing?.();
  }, [onClearEditing]);

  // Load editing project when it changes
  useEffect(() => {
    if (editingProject) {
      loadProjectForEditing(editingProject);
    }
  }, [editingProject, loadProjectForEditing]);

  return (
    <div className="h-full flex gap-6">
      {/* Main Editor */}
      <div className="flex-1 bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-6 flex flex-col">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-bold text-white">
              {isEditing ? 'Editing Project' : 'Creative Studio'}
            </h2>
            <div className="flex bg-white/10 rounded-xl p-1">
              {projectTypes.map((type) => {
                const Icon = type.icon;
                return (
                  <motion.button
                    key={type.id}
                    onClick={() => setProjectType(type.id)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      projectType === type.id
                        ? 'bg-white/20 text-white shadow-lg'
                        : 'text-white/70 hover:text-white hover:bg-white/10'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Icon className="w-4 h-4" />
                    {type.label}
                  </motion.button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-2">
            {isEditing && (
              <motion.button
                onClick={startNewProject}
                className="flex items-center gap-2 px-4 py-2 bg-green-500/80 hover:bg-green-500 text-white rounded-lg transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Plus className="w-4 h-4" />
                New Project
              </motion.button>
            )}
            
            <motion.button
              onClick={handleSave}
              className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {isEditing ? <Edit3 className="w-4 h-4" /> : <Save className="w-4 h-4" />}
              {isEditing ? 'Update' : 'Save'}
            </motion.button>
            
            <motion.button
              onClick={handleShare}
              className="flex items-center gap-2 px-4 py-2 bg-purple-500/80 hover:bg-purple-500 text-white rounded-lg transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Share className="w-4 h-4" />
              Share
            </motion.button>
          </div>
        </div>

        <div className="flex-1 flex flex-col">
          {/* Project Title Input */}
          <div className="mb-4">
            <input
              type="text"
              value={projectTitle}
              onChange={(e) => setProjectTitle(e.target.value)}
              placeholder={`Enter your ${projectType} project title...`}
              className="w-full bg-white/5 border border-white/20 rounded-xl px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-transparent transition-all"
            />
          </div>
          
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder={getPlaceholder()}
            className="flex-1 bg-white/5 border border-white/20 rounded-xl p-4 text-white placeholder-white/50 resize-none focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-transparent transition-all"
            style={{ minHeight: '300px' }}
          />

          <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/20">
            <div className="flex items-center gap-4 text-sm text-white/60">
              <span>{content.length} characters</span>
              <span>•</span>
              <span>{content.split(/\s+/).filter(word => word.length > 0).length} words</span>
            </div>

            <motion.button
              onClick={handleAnalyze}
              disabled={isAnalyzing || !content.trim()}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl font-medium disabled:opacity-50 disabled:cursor-not-allowed"
              whileHover={!isAnalyzing ? { scale: 1.05 } : {}}
              whileTap={!isAnalyzing ? { scale: 0.95 } : {}}
            >
              {isAnalyzing ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                >
                  <Sparkles className="w-5 h-5" />
                </motion.div>
              ) : (
                <Zap className="w-5 h-5" />
              )}
              {isAnalyzing ? 'Analyzing...' : 'Get AI Feedback'}
            </motion.button>
          </div>
        </div>
      </div>

      {/* AI Feedback Panel */}
      <AnimatePresence>
        {showFeedback && aiResponse && (
          <motion.div
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 400, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            transition={{ type: 'spring', damping: 20 }}
            className="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20 p-6 overflow-hidden"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-white">AI Insights</h3>
              <button
                onClick={() => setShowFeedback(false)}
                className="text-white/60 hover:text-white transition-colors"
              >
                <MoreVertical className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-6">
              {/* Emotional Analysis */}
              <div className="bg-white/5 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Heart className="w-5 h-5 text-pink-400" />
                  <h4 className="font-semibold text-white">Emotional Analysis</h4>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-white/70 text-sm capitalize">
                        {aiResponse.emotionalAnalysis.primary_emotion}
                      </span>
                      <span className="text-white text-sm font-medium">
                        {(aiResponse.emotionalAnalysis.intensity * 100).toFixed(0)}%
                      </span>
                    </div>
                    <div className="w-full bg-white/10 rounded-full h-2">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${aiResponse.emotionalAnalysis.intensity * 100}%` }}
                        transition={{ delay: 0.5, duration: 1 }}
                        className="bg-gradient-to-r from-pink-500 to-purple-500 h-2 rounded-full"
                      />
                    </div>
                  </div>
                  
                  <div className="text-center pt-2">
                    <p className="text-2xl font-bold text-white">
                      {(aiResponse.emotionalAnalysis.sentiment * 10).toFixed(1)}
                    </p>
                    <p className="text-xs text-white/60">Sentiment Score</p>
                  </div>
                </div>
              </div>

              {/* AI Feedback */}
              <div className="bg-white/5 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="w-5 h-5 text-yellow-400" />
                  <h4 className="font-semibold text-white">AI Feedback</h4>
                </div>
                
                <p className="text-white/80 text-sm leading-relaxed">
                  {aiResponse.feedback}
                </p>
              </div>

              {/* Suggestions */}
              <div className="bg-white/5 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Zap className="w-5 h-5 text-blue-400" />
                  <h4 className="font-semibold text-white">Suggestions</h4>
                </div>
                
                <div className="space-y-2">
                  {aiResponse.suggestions.map((suggestion, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-white/5 rounded-lg p-3 hover:bg-white/10 transition-colors cursor-pointer"
                    >
                      <p className="text-white/80 text-sm">{suggestion}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CreativeWorkspace;