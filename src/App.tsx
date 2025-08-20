import React, { useState } from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Toaster } from 'react-hot-toast';
import { AuthContext, useAuthProvider } from './hooks/useAuth';
import AuthForm from './components/Auth/AuthForm';
import Navigation from './components/Layout/Navigation';
import StatsGrid from './components/Dashboard/StatsGrid';
import RecentProjects from './components/Dashboard/RecentProjects';
import EmotionalJourney from './components/Dashboard/EmotionalJourney';
import CreativeWorkspace from './components/Studio/CreativeWorkspace';
import AnalyticsDashboard from './components/Analytics/AnalyticsDashboard';
import CommunityFeed from './components/Community/CommunityFeed';

interface DashboardProps {
  onProjectClick?: (project: Project) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onProjectClick }) => {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-white mb-2">Welcome to Your Creative Hub</h1>
        <p className="text-white/70">Your personalized dashboard for human-AI creative collaboration</p>
      </div>
      
      <StatsGrid />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <RecentProjects onProjectClick={onProjectClick} />
        <EmotionalJourney />
      </div>
    </div>
  );
};

const Settings: React.FC = () => {
  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
      <h1 className="text-3xl font-bold text-white mb-6">Settings</h1>
      <div className="space-y-6">
        <div className="bg-white/5 rounded-xl p-4">
          <h3 className="text-lg font-semibold text-white mb-2">AI Collaboration Preferences</h3>
          <p className="text-white/70 text-sm mb-4">Customize how AI provides feedback and suggestions</p>
          <div className="space-y-3">
            <label className="flex items-center gap-3">
              <input type="checkbox" className="rounded" defaultChecked />
              <span className="text-white">Real-time emotional analysis</span>
            </label>
            <label className="flex items-center gap-3">
              <input type="checkbox" className="rounded" defaultChecked />
              <span className="text-white">Creative suggestions during writing</span>
            </label>
            <label className="flex items-center gap-3">
              <input type="checkbox" className="rounded" />
              <span className="text-white">Advanced critique mode</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};

const MainApp: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  
  const handleProjectClick = (project: Project) => {
    setEditingProject(project);
    setActiveTab('studio');
  };
  
  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard onProjectClick={handleProjectClick} />;
      case 'studio':
        return <CreativeWorkspace editingProject={editingProject} onClearEditing={() => setEditingProject(null)} />;
      case 'analytics':
        return <AnalyticsDashboard />;
      case 'community':
        return <CommunityFeed />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard onProjectClick={handleProjectClick} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-pink-900 flex">
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
      
      <main className="flex-1 p-8 overflow-auto">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
        >
          {renderContent()}
        </motion.div>
      </main>
    </div>
  );
};

function App() {
  const authContextValue = useAuthProvider();

  return (
    <AuthContext.Provider value={authContextValue}>
      <Router>
        <div className="min-h-screen">
          <AnimatePresence mode="wait">
            {authContextValue.user ? (
              <MainApp key="app" />
            ) : (
              <AuthForm key="auth" />
            )}
          </AnimatePresence>
          
          <Toaster
            position="top-right"
            toastOptions={{
              style: {
                background: 'rgba(255, 255, 255, 0.1)',
                backdropFilter: 'blur(20px)',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                color: 'white',
              },
            }}
          />
        </div>
      </Router>
    </AuthContext.Provider>
  );
}

export default App;