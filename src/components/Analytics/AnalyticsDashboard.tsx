import React from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  Clock, 
  Zap, 
  Heart,
  Users,
  Award
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  ResponsiveContainer, 
  Tooltip,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar
} from 'recharts';

// Define proper types for tooltip
interface TooltipProps {
  active?: boolean;
  payload?: Array<{
    name: string;
    value: number;
    color: string;
  }>;
  label?: string;
}

const AnalyticsDashboard: React.FC = () => {
  // Mock data for charts
  const creativityData = [
    { name: 'Mon', creativity: 6.5, engagement: 7.2, mood: 8.1 },
    { name: 'Tue', creativity: 7.8, engagement: 8.5, mood: 7.9 },
    { name: 'Wed', creativity: 8.9, engagement: 9.1, mood: 8.7 },
    { name: 'Thu', creativity: 7.2, engagement: 7.8, mood: 8.3 },
    { name: 'Fri', creativity: 9.5, engagement: 9.8, mood: 9.2 },
    { name: 'Sat', creativity: 8.1, engagement: 8.4, mood: 8.8 },
    { name: 'Sun', creativity: 7.6, engagement: 8.0, mood: 8.5 },
  ];

  const projectTypeData = [
    { name: 'Writing', value: 45, color: '#3B82F6' },
    { name: 'Music', value: 30, color: '#8B5CF6' },
    { name: 'Visual', value: 25, color: '#F59E0B' },
  ];

  const emotionalData = [
    { emotion: 'Joy', count: 23, intensity: 8.5 },
    { emotion: 'Wonder', count: 18, intensity: 9.1 },
    { emotion: 'Peace', count: 15, intensity: 7.8 },
    { emotion: 'Excitement', count: 12, intensity: 8.9 },
    { emotion: 'Melancholy', count: 8, intensity: 7.2 },
  ];

  const CustomTooltip: React.FC<TooltipProps> = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white/20 backdrop-blur-xl rounded-lg p-3 border border-white/30"
        >
          <p className="text-white font-medium mb-2">{label}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {entry.value.toFixed(1)}
            </p>
          ))}
        </motion.div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Creative Analytics</h1>
          <p className="text-white/70">Deep insights into your creative journey and AI collaboration</p>
        </div>
        <div className="flex gap-4">
          <motion.button
            className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors border border-white/20"
            whileHover={{ scale: 1.05 }}
          >
            Export Data
          </motion.button>
          <motion.button
            className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg"
            whileHover={{ scale: 1.05 }}
          >
            Generate Report
          </motion.button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { title: 'Weekly Growth', value: '+23%', icon: TrendingUp, color: 'from-green-500 to-emerald-500' },
          { title: 'Avg Session', value: '47 min', icon: Clock, color: 'from-blue-500 to-cyan-500' },
          { title: 'AI Collaborations', value: '127', icon: Zap, color: 'from-purple-500 to-pink-500' },
          { title: 'Impact Score', value: '8.7/10', icon: Heart, color: 'from-red-500 to-pink-500' },
        ].map((metric, index) => {
          const Icon = metric.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-12 h-12 bg-gradient-to-r ${metric.color} rounded-xl flex items-center justify-center`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-1">{metric.value}</h3>
              <p className="text-white/60 text-sm">{metric.title}</p>
            </motion.div>
          );
        })}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Creativity Trends */}
        <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
          <h3 className="text-xl font-bold text-white mb-6">Creativity & Engagement Trends</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={creativityData}>
                <XAxis 
                  dataKey="name" 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#ffffff60', fontSize: 12 }}
                />
                <YAxis 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#ffffff60', fontSize: 12 }}
                  domain={[0, 10]}
                />
                <Tooltip content={<CustomTooltip />} />
                <Line 
                  type="monotone" 
                  dataKey="creativity" 
                  stroke="#8B5CF6" 
                  strokeWidth={3}
                  dot={{ fill: '#8B5CF6', strokeWidth: 2, r: 6 }}
                  name="Creativity"
                />
                <Line 
                  type="monotone" 
                  dataKey="engagement" 
                  stroke="#3B82F6" 
                  strokeWidth={3}
                  dot={{ fill: '#3B82F6', strokeWidth: 2, r: 6 }}
                  name="Engagement"
                />
                <Line 
                  type="monotone" 
                  dataKey="mood" 
                  stroke="#F59E0B" 
                  strokeWidth={3}
                  dot={{ fill: '#F59E0B', strokeWidth: 2, r: 6 }}
                  name="Mood"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Project Types Distribution */}
        <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
          <h3 className="text-xl font-bold text-white mb-6">Project Type Distribution</h3>
          <div className="h-80 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={projectTypeData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {projectTypeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    borderRadius: '8px',
                    backdropFilter: 'blur(20px)'
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-6 mt-4">
            {projectTypeData.map((type, index) => (
              <div key={index} className="flex items-center gap-2">
                <div 
                  className="w-4 h-4 rounded-full" 
                  style={{ backgroundColor: type.color }}
                />
                <span className="text-white/80 text-sm">{type.name}</span>
                <span className="text-white/60 text-sm">({type.value}%)</span>
              </div>
            ))}
          </div>
        </div>

        {/* Emotional Landscape */}
        <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20 lg:col-span-2">
          <h3 className="text-xl font-bold text-white mb-6">Emotional Landscape</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={emotionalData}>
                <XAxis 
                  dataKey="emotion" 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#ffffff60', fontSize: 12 }}
                />
                <YAxis 
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#ffffff60', fontSize: 12 }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Bar 
                  dataKey="count" 
                  fill="url(#emotionalGradient)"
                  radius={[8, 8, 0, 0]}
                  name="Frequency"
                />
                <defs>
                  <linearGradient id="emotionalGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.9}/>
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0.7}/>
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Insights Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-xl rounded-2xl p-6 border border-purple-500/30"
        >
          <div className="flex items-center gap-3 mb-4">
            <Award className="w-8 h-8 text-purple-400" />
            <h4 className="text-lg font-bold text-white">Peak Performance</h4>
          </div>
          <p className="text-white/80 text-sm mb-3">
            Your creativity peaks on Fridays with an average score of 9.5/10
          </p>
          <div className="text-purple-300 text-xs">Best time: 2-4 PM</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 backdrop-blur-xl rounded-2xl p-6 border border-blue-500/30"
        >
          <div className="flex items-center gap-3 mb-4">
            <Users className="w-8 h-8 text-blue-400" />
            <h4 className="text-lg font-bold text-white">AI Synergy</h4>
          </div>
          <p className="text-white/80 text-sm mb-3">
            Your collaboration with AI improved output quality by 34%
          </p>
          <div className="text-blue-300 text-xs">Most helpful: Emotional feedback</div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 backdrop-blur-xl rounded-2xl p-6 border border-green-500/30"
        >
          <div className="flex items-center gap-3 mb-4">
            <TrendingUp className="w-8 h-8 text-green-400" />
            <h4 className="text-lg font-bold text-white">Growth Trajectory</h4>
          </div>
          <p className="text-white/80 text-sm mb-3">
            Consistent 23% weekly improvement in emotional resonance
          </p>
          <div className="text-green-300 text-xs">Target: 95% by month-end</div>
        </motion.div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;