import React from 'react';
import { motion } from 'framer-motion';
import { 
  Heart, 
  MessageCircle, 
  Share, 
  Bookmark, 
  MoreHorizontal,
  Sparkles,
  TrendingUp
} from 'lucide-react';

const CommunityFeed: React.FC = () => {
  const featuredPosts = [
    {
      id: 1,
      author: {
        name: 'Sarah Chen',
        avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150',
        badge: 'Creative Partner'
      },
      title: 'The Symphony of Digital Dreams',
      type: 'writing',
      content: 'In the twilight of consciousness, where dreams and algorithms dance together, I found myself writing this piece with my AI collaborator. The emotional journey was extraordinary...',
      metrics: {
        emotionalImpact: 9.2,
        aiCollaborations: 15,
        communityLove: 127
      },
      likes: 245,
      comments: 34,
      shares: 18,
      timeAgo: '2 hours ago',
      featured: true
    },
    {
      id: 2,
      author: {
        name: 'Marcus Rivera',
        avatar: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150',
        badge: 'AI Whisperer'
      },
      title: 'Midnight Jazz AI Collaboration',
      type: 'music',
      content: 'Just finished a 3-hour session with Claude creating this haunting jazz piece. The AI helped me discover chord progressions I never would have tried. Magic happens when human intuition meets artificial creativity.',
      metrics: {
        emotionalImpact: 8.7,
        aiCollaborations: 23,
        communityLove: 89
      },
      likes: 156,
      comments: 28,
      shares: 12,
      timeAgo: '4 hours ago',
      featured: false
    },
    {
      id: 3,
      author: {
        name: 'Elena Vasquez',
        avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150',
        badge: 'Visual Poet'
      },
      title: 'Abstract Emotions: AI-Guided Visual Journey',
      type: 'visual',
      content: 'Exploring the intersection of human emotion and AI perception through abstract visual concepts. This collaboration pushed my artistic boundaries in ways I never imagined.',
      metrics: {
        emotionalImpact: 8.9,
        aiCollaborations: 8,
        communityLove: 203
      },
      likes: 312,
      comments: 45,
      shares: 29,
      timeAgo: '6 hours ago',
      featured: true
    }
  ];

  const getTypeColor = (type: string) => {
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

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'writing':
        return '✍️';
      case 'music':
        return '🎵';
      case 'visual':
        return '🎨';
      default:
        return '✨';
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Community</h1>
          <p className="text-white/70">Discover amazing human-AI collaborations from our creative community</p>
        </div>
        <div className="flex gap-3">
          <motion.button
            className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors border border-white/20"
            whileHover={{ scale: 1.05 }}
          >
            <TrendingUp className="w-4 h-4 inline mr-2" />
            Trending
          </motion.button>
          <motion.button
            className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg"
            whileHover={{ scale: 1.05 }}
          >
            Share Your Work
          </motion.button>
        </div>
      </div>

      {/* Featured Section */}
      <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-2xl p-6 border border-purple-500/20">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-5 h-5 text-yellow-400" />
          <h2 className="text-xl font-bold text-white">Featured Collaborations</h2>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {featuredPosts.filter(post => post.featured).map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/5 rounded-xl p-5 border border-white/10 hover:bg-white/10 transition-all duration-300 group cursor-pointer"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <img 
                    src={post.author.avatar} 
                    alt={post.author.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-white">{post.author.name}</h4>
                    <p className="text-xs text-purple-400">{post.author.badge}</p>
                  </div>
                </div>
                <button className="text-white/50 hover:text-white transition-colors">
                  <MoreHorizontal className="w-5 h-5" />
                </button>
              </div>

              <div className="mb-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">{getTypeIcon(post.type)}</span>
                  <h3 className="font-bold text-white group-hover:text-purple-300 transition-colors">
                    {post.title}
                  </h3>
                </div>
                <p className="text-white/80 text-sm leading-relaxed line-clamp-3">
                  {post.content}
                </p>
              </div>

              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-4 text-xs text-white/60">
                  <span>Impact: {post.metrics.emotionalImpact}/10</span>
                  <span>•</span>
                  <span>{post.metrics.aiCollaborations} AI Sessions</span>
                </div>
                <span className="text-xs text-white/50">{post.timeAgo}</span>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-white/10">
                <div className="flex items-center gap-6">
                  <button className="flex items-center gap-2 text-white/60 hover:text-pink-400 transition-colors group">
                    <Heart className="w-4 h-4 group-hover:fill-current" />
                    <span className="text-sm">{post.likes}</span>
                  </button>
                  <button className="flex items-center gap-2 text-white/60 hover:text-blue-400 transition-colors">
                    <MessageCircle className="w-4 h-4" />
                    <span className="text-sm">{post.comments}</span>
                  </button>
                  <button className="flex items-center gap-2 text-white/60 hover:text-green-400 transition-colors">
                    <Share className="w-4 h-4" />
                    <span className="text-sm">{post.shares}</span>
                  </button>
                </div>
                <button className="text-white/60 hover:text-yellow-400 transition-colors">
                  <Bookmark className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Community Feed */}
      <div className="bg-white/10 backdrop-blur-xl rounded-2xl border border-white/20">
        <div className="p-6 border-b border-white/20">
          <h2 className="text-xl font-bold text-white">Latest Collaborations</h2>
        </div>
        
        <div className="divide-y divide-white/10">
          {featuredPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-6 hover:bg-white/5 transition-all duration-300 cursor-pointer group"
            >
              <div className="flex items-start gap-4">
                <img 
                  src={post.author.avatar} 
                  alt={post.author.name}
                  className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                />
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <h4 className="font-semibold text-white">{post.author.name}</h4>
                    <span className="px-2 py-1 bg-purple-500/20 text-purple-300 text-xs rounded-full">
                      {post.author.badge}
                    </span>
                    <span className="text-white/50 text-sm">•</span>
                    <span className="text-white/50 text-sm">{post.timeAgo}</span>
                  </div>
                  
                  <div className="mb-3">
                    <div className="flex items-center gap-2 mb-2">
                      <div className={`w-6 h-6 bg-gradient-to-r ${getTypeColor(post.type)} rounded-lg flex items-center justify-center text-sm`}>
                        {getTypeIcon(post.type)}
                      </div>
                      <h3 className="font-bold text-white group-hover:text-purple-300 transition-colors">
                        {post.title}
                      </h3>
                    </div>
                    <p className="text-white/80 text-sm leading-relaxed">
                      {post.content}
                    </p>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-6">
                      <button className="flex items-center gap-2 text-white/60 hover:text-pink-400 transition-colors group">
                        <Heart className="w-4 h-4 group-hover:fill-current" />
                        <span className="text-sm">{post.likes}</span>
                      </button>
                      <button className="flex items-center gap-2 text-white/60 hover:text-blue-400 transition-colors">
                        <MessageCircle className="w-4 h-4" />
                        <span className="text-sm">{post.comments}</span>
                      </button>
                      <button className="flex items-center gap-2 text-white/60 hover:text-green-400 transition-colors">
                        <Share className="w-4 h-4" />
                        <span className="text-sm">{post.shares}</span>
                      </button>
                    </div>
                    
                    <div className="flex items-center gap-4 text-xs text-white/50">
                      <span>Impact: {post.metrics.emotionalImpact}/10</span>
                      <button className="text-white/60 hover:text-yellow-400 transition-colors">
                        <Bookmark className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CommunityFeed;