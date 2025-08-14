import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Target, Award, Clock, AlertTriangle, CheckCircle } from 'lucide-react';
import Layout from '../../components/layout/Layout';
import AccuracyChart from '../../components/charts/AccuracyChart';
import PrepositionChart from '../../components/charts/PrepositionChart';
import ProgressTrendChart from '../../components/charts/ProgressTrendChart';
import { useAppContext } from '../../contexts/AppContext';
import { PrepositionType } from '../../types';

const StatisticsPage: React.FC = () => {
  const { state } = useAppContext();
  const { userProgress, recentAnswers } = state;

  const overallAccuracy = userProgress.totalQuestions > 0 
    ? Math.round((userProgress.correctAnswers / userProgress.totalQuestions) * 100)
    : 0;

  // Find weakest and strongest prepositions
  const prepositionStats = Object.entries(userProgress.prepositionStats)
    .map(([prep, stats]) => ({
      preposition: prep as PrepositionType,
      accuracy: stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0,
      total: stats.total,
    }))
    .filter(stat => stat.total > 0)
    .sort((a, b) => a.accuracy - b.accuracy);

  const weakestPreposition = prepositionStats[0];
  const strongestPreposition = prepositionStats[prepositionStats.length - 1];

  // Recent activity
  const recentActivity = recentAnswers.slice(0, 5);

  // Learning recommendations
  const getRecommendations = () => {
    const recommendations = [];
    
    if (overallAccuracy < 70) {
      recommendations.push({
        icon: '📚',
        title: '加強基礎學習',
        description: '建議重新閱讀介系詞用法規則，鞏固基礎知識'
      });
    }
    
    if (weakestPreposition && weakestPreposition.accuracy < 60) {
      recommendations.push({
        icon: '🎯',
        title: `重點練習 ${weakestPreposition.preposition.toUpperCase()}`,
        description: `您在 ${weakestPreposition.preposition.toUpperCase()} 的準確率較低，建議多做相關練習`
      });
    }
    
    if (userProgress.streakCount < 3) {
      recommendations.push({
        icon: '💪',
        title: '保持練習頻率',
        description: '建議每天堅持練習，培養良好的學習習慣'
      });
    }
    
    if (recommendations.length === 0) {
      recommendations.push({
        icon: '🏆',
        title: '保持優秀表現',
        description: '您的學習表現很好，繼續保持下去！'
      });
    }
    
    return recommendations;
  };

  const recommendations = getRecommendations();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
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
        {/* Header */}
        <motion.div variants={itemVariants} className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">學習統計分析</h1>
          <p className="text-gray-600">
            詳細分析您的學習進度，找出改進方向
          </p>
        </motion.div>

        {/* Overview Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <motion.div variants={itemVariants} className="card">
            <div className="flex items-center">
              <div className="p-3 rounded-lg bg-primary-100">
                <Target className="w-6 h-6 text-primary-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">整體準確率</p>
                <p className="text-2xl font-bold text-gray-900">{overallAccuracy}%</p>
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="card">
            <div className="flex items-center">
              <div className="p-3 rounded-lg bg-green-100">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">已答題目</p>
                <p className="text-2xl font-bold text-gray-900">{userProgress.totalQuestions}</p>
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="card">
            <div className="flex items-center">
              <div className="p-3 rounded-lg bg-accent-100">
                <Award className="w-6 h-6 text-accent-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">連續答對</p>
                <p className="text-2xl font-bold text-gray-900">{userProgress.streakCount}</p>
              </div>
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="card">
            <div className="flex items-center">
              <div className="p-3 rounded-lg bg-purple-100">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">正確答案</p>
                <p className="text-2xl font-bold text-gray-900">{userProgress.correctAnswers}</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div variants={itemVariants} className="card">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">整體正確率分布</h2>
            <AccuracyChart />
          </motion.div>

          <motion.div variants={itemVariants} className="card">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">各介系詞掌握程度</h2>
            <PrepositionChart />
          </motion.div>
        </div>

        {/* Progress Trend */}
        <motion.div variants={itemVariants} className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">學習進度趨勢</h2>
          <ProgressTrendChart />
        </motion.div>

        {/* Performance Analysis */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Strengths & Weaknesses */}
          <motion.div variants={itemVariants} className="card">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">優勢與弱點分析</h2>
            
            {strongestPreposition && (
              <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <div>
                    <p className="font-medium text-green-800">最強項目</p>
                    <p className="text-sm text-green-700">
                      {strongestPreposition.preposition.toUpperCase()} - {strongestPreposition.accuracy}% 準確率
                    </p>
                  </div>
                </div>
              </div>
            )}

            {weakestPreposition && (
              <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                <div className="flex items-center space-x-3">
                  <AlertTriangle className="w-5 h-5 text-orange-600" />
                  <div>
                    <p className="font-medium text-orange-800">需要改進</p>
                    <p className="text-sm text-orange-700">
                      {weakestPreposition.preposition.toUpperCase()} - {weakestPreposition.accuracy}% 準確率
                    </p>
                  </div>
                </div>
              </div>
            )}
          </motion.div>

          {/* Recent Activity */}
          <motion.div variants={itemVariants} className="card">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">最近答題記錄</h2>
            
            {recentActivity.length > 0 ? (
              <div className="space-y-3">
                {recentActivity.map((answer, index) => (
                  <div 
                    key={`${answer.questionId}-${answer.timestamp}`}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${
                        answer.isCorrect ? 'bg-green-500' : 'bg-red-500'
                      }`} />
                      <div>
                        <p className="text-sm font-medium">
                          {answer.preposition.toUpperCase()} - {answer.isCorrect ? '正確' : '錯誤'}
                        </p>
                        <p className="text-xs text-gray-500">
                          {new Date(answer.timestamp).toLocaleString()}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs text-gray-500">
                      {Math.round(answer.timeTaken / 1000)}s
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <Clock className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                <p>尚無答題記錄</p>
              </div>
            )}
          </motion.div>
        </div>

        {/* Recommendations */}
        <motion.div variants={itemVariants} className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">學習建議</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {recommendations.map((rec, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg border border-blue-200"
              >
                <div className="text-2xl mb-2">{rec.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{rec.title}</h3>
                <p className="text-sm text-gray-700">{rec.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </Layout>
  );
};

export default StatisticsPage;