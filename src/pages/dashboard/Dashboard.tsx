import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../../contexts/AppContext';
import { BookOpen, Target, TrendingUp, Clock, Zap, Award } from 'lucide-react';
import Layout from '../../components/layout/Layout';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { state } = useAppContext();
  const { userProgress, settings } = state;

  const overallAccuracy = userProgress.totalQuestions > 0 
    ? Math.round((userProgress.correctAnswers / userProgress.totalQuestions) * 100)
    : 0;

  // Calculate real progress from user data
  const prepositionCards = [
    { 
      name: 'IN', 
      progress: userProgress.prepositionStats.in.total > 0 
        ? Math.round((userProgress.prepositionStats.in.correct / userProgress.prepositionStats.in.total) * 100) 
        : 0,
      color: 'from-blue-500 to-blue-600',
      textColor: 'text-blue-600'
    },
    { 
      name: 'ON', 
      progress: userProgress.prepositionStats.on.total > 0 
        ? Math.round((userProgress.prepositionStats.on.correct / userProgress.prepositionStats.on.total) * 100) 
        : 0,
      color: 'from-green-500 to-green-600',
      textColor: 'text-green-600'
    },
    { 
      name: 'AT', 
      progress: userProgress.prepositionStats.at.total > 0 
        ? Math.round((userProgress.prepositionStats.at.correct / userProgress.prepositionStats.at.total) * 100) 
        : 0,
      color: 'from-purple-500 to-purple-600',
      textColor: 'text-purple-600'
    },
    { 
      name: 'WITH', 
      progress: userProgress.prepositionStats.with.total > 0 
        ? Math.round((userProgress.prepositionStats.with.correct / userProgress.prepositionStats.with.total) * 100) 
        : 0,
      color: 'from-amber-500 to-orange-500',
      textColor: 'text-amber-600'
    },
    { 
      name: 'FOR', 
      progress: userProgress.prepositionStats.for.total > 0 
        ? Math.round((userProgress.prepositionStats.for.correct / userProgress.prepositionStats.for.total) * 100) 
        : 0,
      color: 'from-red-500 to-red-600',
      textColor: 'text-red-600'
    },
    { 
      name: 'BY', 
      progress: userProgress.prepositionStats.by.total > 0 
        ? Math.round((userProgress.prepositionStats.by.correct / userProgress.prepositionStats.by.total) * 100) 
        : 0,
      color: 'from-indigo-500 to-indigo-600',
      textColor: 'text-indigo-600'
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <Layout>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-8"
      >
        {/* Welcome Section */}
        <motion.div variants={itemVariants} className="text-center">
          <motion.h1 
            className="text-2xl sm:text-3xl lg:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-3"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            歡迎回到介系詞大師
          </motion.h1>
          <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
            掌握職場英語的關鍵 - 讓我們一起征服這些重要的介系詞吧！
          </p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <motion.div variants={itemVariants} className="card group hover:shadow-lg transition-shadow">
            <div className="flex items-center">
              <div className="p-3 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 shadow-lg">
                <Target className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <div className="ml-3 sm:ml-4 min-w-0">
                <p className="text-xs sm:text-sm font-medium text-gray-600 truncate">總正確率</p>
                <p className="text-xl sm:text-2xl font-bold text-gray-900">{overallAccuracy}%</p>
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="card group hover:shadow-lg transition-shadow">
            <div className="flex items-center">
              <div className="p-3 rounded-xl bg-gradient-to-br from-green-500 to-green-600 shadow-lg">
                <BookOpen className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <div className="ml-3 sm:ml-4 min-w-0">
                <p className="text-xs sm:text-sm font-medium text-gray-600 truncate">已完成題目</p>
                <p className="text-xl sm:text-2xl font-bold text-gray-900">{userProgress.totalQuestions}</p>
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="card group hover:shadow-lg transition-shadow">
            <div className="flex items-center">
              <div className="p-3 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 shadow-lg">
                <Zap className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <div className="ml-3 sm:ml-4 min-w-0">
                <p className="text-xs sm:text-sm font-medium text-gray-600 truncate">連續答對</p>
                <p className="text-xl sm:text-2xl font-bold text-gray-900">{userProgress.streakCount}</p>
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="card group hover:shadow-lg transition-shadow">
            <div className="flex items-center">
              <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-500 shadow-lg">
                <Award className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
              </div>
              <div className="ml-3 sm:ml-4 min-w-0">
                <p className="text-xs sm:text-sm font-medium text-gray-600 truncate">每日目標</p>
                <p className="text-xl sm:text-2xl font-bold text-gray-900">{settings.dailyGoal}</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Preposition Progress Cards */}
        <motion.div variants={itemVariants}>
          <h2 className="text-xl font-bold text-gray-900 mb-6">介系詞掌握度</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {prepositionCards.map((prep, index) => (
              <motion.div
                key={prep.name}
                variants={itemVariants}
                whileHover={{ scale: 1.05, y: -5 }}
                onClick={() => navigate(`/learn/${prep.name.toLowerCase()}`)}
                className="card text-center cursor-pointer group hover:shadow-lg transition-all duration-200"
              >
                <div className={`w-12 h-12 mx-auto mb-3 rounded-full bg-gradient-to-br ${prep.color} flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow`}>
                  <span className="text-white font-bold text-sm">{prep.name}</span>
                </div>
                
                {/* Progress Ring */}
                <div className="relative w-16 h-16 mx-auto mb-2">
                  <svg className="transform -rotate-90 w-16 h-16">
                    <circle
                      cx="32"
                      cy="32"
                      r="28"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                      className="text-gray-200"
                    />
                    <motion.circle
                      cx="32"
                      cy="32"
                      r="28"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                      className={prep.textColor}
                      strokeDasharray={`${2 * Math.PI * 28}`}
                      strokeDashoffset={`${2 * Math.PI * 28 * (1 - prep.progress / 100)}`}
                      strokeLinecap="round"
                      initial={{ strokeDashoffset: `${2 * Math.PI * 28}` }}
                      animate={{ strokeDashoffset: `${2 * Math.PI * 28 * (1 - prep.progress / 100)}` }}
                      transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className={`text-sm font-bold ${prep.textColor}`}>
                      {prep.progress}%
                    </span>
                  </div>
                </div>
                
                <p className="text-xs text-gray-500">
                  {prep.progress === 0 ? '尚未開始' : prep.progress >= 80 ? '已精通' : '學習中'}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div variants={itemVariants}>
          <h2 className="text-xl font-bold text-gray-900 mb-6">快速開始</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.button
              onClick={() => navigate('/learn')}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-500 to-blue-600 p-6 text-left text-white shadow-lg hover:shadow-xl transition-all duration-200"
            >
              <div className="relative z-10">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2 bg-white bg-opacity-20 rounded-lg">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <span className="font-semibold text-xl">開始學習</span>
                </div>
                <p className="text-blue-100 text-sm">
                  深入學習介系詞的用法規則和實際例句
                </p>
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-white bg-opacity-10 rounded-full transform translate-x-8 -translate-y-8 group-hover:scale-110 transition-transform duration-300" />
            </motion.button>

            <motion.button
              onClick={() => navigate('/practice')}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-orange-500 to-red-500 p-6 text-left text-white shadow-lg hover:shadow-xl transition-all duration-200"
            >
              <div className="relative z-10">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2 bg-white bg-opacity-20 rounded-lg">
                    <Target className="w-6 h-6" />
                  </div>
                  <span className="font-semibold text-xl">智能練習</span>
                </div>
                <p className="text-orange-100 text-sm">
                  通過個人化練習提升您的介系詞運用能力
                </p>
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-white bg-opacity-10 rounded-full transform translate-x-8 -translate-y-8 group-hover:scale-110 transition-transform duration-300" />
            </motion.button>
          </div>
        </motion.div>

        {/* Today's Goal Progress */}
        {userProgress.totalQuestions > 0 && (
          <motion.div variants={itemVariants} className="card">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">今日學習進度</h3>
              <span className="text-sm text-gray-500">
                {Math.min(userProgress.totalQuestions, settings.dailyGoal)}/{settings.dailyGoal}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <motion.div
                className="h-3 bg-gradient-to-r from-green-400 to-green-500 rounded-full"
                initial={{ width: 0 }}
                animate={{ 
                  width: `${Math.min((userProgress.totalQuestions / settings.dailyGoal) * 100, 100)}%` 
                }}
                transition={{ duration: 1, delay: 0.5 }}
              />
            </div>
            <p className="text-sm text-gray-600 mt-2">
              {userProgress.totalQuestions >= settings.dailyGoal 
                ? "🎉 恭喜！您已完成今日學習目標！" 
                : `還需完成 ${settings.dailyGoal - userProgress.totalQuestions} 道題目`}
            </p>
          </motion.div>
        )}
      </motion.div>
    </Layout>
  );
};

export default Dashboard;