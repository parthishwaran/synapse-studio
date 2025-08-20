import React from 'react';
import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { FileText, Music, Palette, Users, Calendar, Heart } from 'lucide-react';
import { Project } from '../../types';
import { format } from 'date-fns';
import { useAuth } from '../../hooks/useAuth';
import { FirebaseService } from '../../lib/firebaseService';

interface RecentProjectsProps {
  onProjectClick?: (project: Project) => void;
}

const RecentProjects: React.FC<RecentProjectsProps> = ({ onProjectClick }) => {
  const { user } = useAuth();
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  const refreshProjects = useCallback(() => {
    if (user) {
      setLoading(true);
      FirebaseService.getUserProjects(user.id)
        .then(setProjects)
        .catch(console.error)
        .finally(() => setLoading(false));
    }
  }, [user]);

  useEffect(() => {
    refreshProjects();
  }, [refreshProjects]);

  // Listen for storage changes to refresh projects when new ones are added
  useEffect(() => {
    const handleStorageChange = () => {
      refreshProjects();
    };

    window.addEventListener('storage', handleStorageChange);
    // Also listen for custom event when projects are saved
    window.addEventListener('projectSaved', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('projectSaved', handleStorageChange);
    };
  }, [user, refreshProjects]);

  if (loading) {
    return (
      <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
        <div className="animate-pulse">
          <div className="h-6 bg-white/20 rounded mb-4"></div>
          <div className="space-y-3">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-20 bg-white/10 rounded-xl"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  const getProjectIcon = (type: Project['type']) => {
    switch (type) {
      case 'writing':
        return FileText;
      case 'music':
        return Music;
      case 'visual':
        return Palette;
      default:
        return FileText;
    }
  };

  const getTypeColor = (type: Project['type']) => {
    switch (type) {
      case 'writing':
        return 'from-blue-500 to-cyan-500';
      case 'music':
        return 'from-purple-500 to-pink-500';
      case 'visual':
        return 'from-orange-500 to-red-500';
      default:
        return 'from-gray-500 to-gray-600';
    }
  };

  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-white">Recent Projects</h2>
        <motion.button
          className="text-sm text-purple-400 hover:text-purple-300 transition-colors"
          whileHover={{ scale: 1.05 }}
        >
          View All
        </motion.button>
      </div>

      <div className="space-y-4">
        {projects.map((project, index) => {
          const Icon = getProjectIcon(project.type);
          
          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/5 rounded-xl p-4 border border-white/10 hover:bg-white/10 transition-all duration-300 group cursor-pointer"
              whileHover={{ scale: 1.02 }}
              onClick={() => onProjectClick?.(project)}
            >
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 bg-gradient-to-r ${getTypeColor(project.type)} rounded-xl flex items-center justify-center flex-shrink-0`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold text-white group-hover:text-purple-300 transition-colors">
                      {project.title}
                    </h3>
                    <div className="flex items-center gap-2 text-xs text-white/60">
                      <Calendar className="w-3 h-3" />
                      {format(new Date(project.updated_at), 'MMM d')}
                    </div>
                  </div>
                  
                  <p className="text-white/70 text-sm mb-3 line-clamp-2">
                    {project.description}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-xs text-white/60">
                      <div className="flex items-center gap-1">
                        <Heart className="w-3 h-3" />
                        {project.emotional_analysis.engagement_score.toFixed(1)}
                      </div>
                      
                      {project.collaborators.length > 0 && (
                        <div className="flex items-center gap-1">
                          <Users className="w-3 h-3" />
                          {project.collaborators.length + 1}
                        </div>
                      )}
                      
                      <span className="capitalize px-2 py-1 rounded-full bg-white/10 text-xs">
                        {project.type}
                      </span>
                    </div>
                    
                    <div className="flex items-center gap-1">
                      <div className="w-2 h-2 rounded-full bg-green-400"></div>
                      <span className="text-xs text-white/60">Active</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default RecentProjects;