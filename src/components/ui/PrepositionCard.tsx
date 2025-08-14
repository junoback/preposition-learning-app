import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Target, TrendingUp } from 'lucide-react';
import { PrepositionType } from '../../types';
import { useAppContext } from '../../contexts/AppContext';

interface PrepositionCardProps {
  preposition: PrepositionType;
  title: string;
  description: string;
  color: string;
  index: number;
}

const PrepositionCard: React.FC<PrepositionCardProps> = ({
  preposition,
  title,
  description,
  color,
  index
}) => {
  const navigate = useNavigate();
  const { state } = useAppContext();
  
  const stats = state.userProgress.prepositionStats[preposition];
  const accuracy = stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0;

  const handleCardClick = () => {
    navigate(`/learn/${preposition}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.1 }}
      whileHover={{ scale: 1.02, y: -5 }}
      whileTap={{ scale: 0.98 }}
      onClick={handleCardClick}
      className="card cursor-pointer group relative overflow-hidden"
    >
      {/* Background gradient */}
      <div className={`absolute inset-0 opacity-5 ${color} transition-opacity group-hover:opacity-10`} />
      
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className={`w-12 h-12 rounded-full ${color} bg-opacity-10 flex items-center justify-center`}>
          <span className={`text-xl font-bold ${color.replace('bg-', 'text-')}`}>
            {preposition.toUpperCase()}
          </span>
        </div>
        <BookOpen className={`w-5 h-5 ${color.replace('bg-', 'text-')} opacity-60`} />
      </div>

      {/* Content */}
      <h3 className="text-lg font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600 text-sm mb-4 line-clamp-2">{description}</p>

      {/* Stats */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-1">
            <Target className="w-4 h-4 text-green-500" />
            <span className="text-sm font-medium text-gray-700">{accuracy}%</span>
          </div>
          
          <div className="flex items-center space-x-1">
            <TrendingUp className="w-4 h-4 text-blue-500" />
            <span className="text-sm font-medium text-gray-700">{stats.total}</span>
          </div>
        </div>

        <motion.div
          className={`px-3 py-1 rounded-full ${color} bg-opacity-10 text-xs font-medium`}
          whileHover={{ scale: 1.05 }}
        >
          <span className={color.replace('bg-', 'text-')}>
            開始學習
          </span>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default PrepositionCard;