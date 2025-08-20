import React from 'react';
import { motion } from 'framer-motion';
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
import { mockProjects } from '../../lib/mockData';

interface TooltipProps {
  active?: boolean;
  payload?: Array<{
    payload: {
      emotion: string;
      intensity: number;
    };
  }>;
  label?: string;
}

const EmotionalJourney: React.FC = () => {
  // Transform emotional journey data for chart
  const chartData = mockProjects[0]?.emotional_analysis.emotional_journey.map((point, index) => ({
    time: `${index * 25}%`,
    intensity: point.intensity * 100,
    emotion: point.emotion,
  })) || [];

  const CustomTooltip: React.FC<TooltipProps> = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white/20 backdrop-blur-xl rounded-lg p-3 border border-white/30"
        >
          <p className="text-white font-medium">{data.emotion}</p>
          <p className="text-purple-300 text-sm">
            Intensity: {data.intensity.toFixed(1)}%
          </p>
          <p className="text-white/60 text-xs">Progress: {label}</p>
        </motion.div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-bold text-white mb-1">Emotional Journey</h2>
          <p className="text-white/60 text-sm">Real-time emotional analysis of your latest work</p>
        </div>
        <div className="text-right">
          <p className="text-2xl font-bold text-white">8.7</p>
          <p className="text-xs text-white/60">Engagement Score</p>
        </div>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <defs>
              <linearGradient id="emotionalGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0.1}/>
              </linearGradient>
            </defs>
            <XAxis 
              dataKey="time" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#ffffff60', fontSize: 12 }}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#ffffff60', fontSize: 12 }}
              domain={[0, 100]}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey="intensity"
              stroke="#8B5CF6"
              strokeWidth={3}
              fill="url(#emotionalGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/20">
        <div className="text-center">
          <p className="text-lg font-bold text-white">Wonder</p>
          <p className="text-xs text-white/60">Primary Emotion</p>
        </div>
        <div className="text-center">
          <p className="text-lg font-bold text-green-400">+12%</p>
          <p className="text-xs text-white/60">vs Last Project</p>
        </div>
        <div className="text-center">
          <p className="text-lg font-bold text-white">82%</p>
          <p className="text-xs text-white/60">Intensity</p>
        </div>
      </div>
    </div>
  );
};

export default EmotionalJourney;