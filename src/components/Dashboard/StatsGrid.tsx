import React from 'react';
import { motion } from 'framer-motion';
import { 
  Zap, 
  Clock, 
  Heart, 
  TrendingUp, 
  Users, 
  Sparkles 
} from 'lucide-react';

const StatsGrid: React.FC = () => {
  const stats = [
    {
      id: 1,
      title: 'AI Collaborations',
      value: '127',
      change: '+23%',
      icon: Zap,
      color: 'from-purple-500 to-blue-500',
      description: 'This week'
    },
    {
      id: 2,
      title: 'Creative Hours',
      value: '43.2',
      change: '+15%',
      icon: Clock,
      color: 'from-blue-500 to-teal-500',
      description: 'This week'
    },
    {
      id: 3,
      title: 'Emotional Impact',
      value: '8.7/10',
      change: '+12%',
      icon: Heart,
      color: 'from-pink-500 to-rose-500',
      description: 'Average score'
    },
    {
      id: 4,
      title: 'Growth Rate',
      value: '94%',
      change: '+8%',
      icon: TrendingUp,
      color: 'from-green-500 to-emerald-500',
      description: 'Skill improvement'
    },
    {
      id: 5,
      title: 'Community',
      value: '2.4K',
      change: '+31%',
      icon: Users,
      color: 'from-orange-500 to-red-500',
      description: 'Followers'
    },
    {
      id: 6,
      title: 'Inspiration Score',
      value: '9.2',
      change: '+5%',
      icon: Sparkles,
      color: 'from-violet-500 to-purple-500',
      description: 'Weekly average'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {stats.map((stat, index) => {
        const Icon = stat.icon;
        
        return (
          <motion.div
            key={stat.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20 hover:bg-white/20 transition-all duration-300 group"
            whileHover={{ scale: 1.02, y: -5 }}
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <span className={`text-sm font-semibold px-3 py-1 rounded-full ${
                stat.change.startsWith('+') 
                  ? 'bg-green-500/20 text-green-400' 
                  : 'bg-red-500/20 text-red-400'
              }`}>
                {stat.change}
              </span>
            </div>
            
            <div>
              <h3 className="text-2xl font-bold text-white mb-1">{stat.value}</h3>
              <p className="text-white/60 text-sm mb-1">{stat.title}</p>
              <p className="text-white/40 text-xs">{stat.description}</p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};

export default StatsGrid;