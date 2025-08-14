import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Trophy, Target, Clock, ArrowRight, RefreshCw, Home } from 'lucide-react';
import { UserAnswer, PrepositionType } from '../../types';

interface PracticeResultsProps {
  answers: UserAnswer[];
  prepositionType?: PrepositionType;
  onRetry: () => void;
}

const PracticeResults: React.FC<PracticeResultsProps> = ({
  answers,
  prepositionType,
  onRetry
}) => {
  const navigate = useNavigate();
  
  const correctAnswers = answers.filter(answer => answer.isCorrect).length;
  const totalQuestions = answers.length;
  const accuracy = Math.round((correctAnswers / totalQuestions) * 100);
  const totalTime = Math.round(answers.reduce((sum, answer) => sum + answer.timeTaken, 0) / 1000);
  const averageTime = Math.round(totalTime / totalQuestions);

  const getPerformanceMessage = (accuracy: number) => {
    if (accuracy >= 90) return { message: '出色！您已經熟練掌握了', color: 'text-green-600', icon: '🏆' };
    if (accuracy >= 75) return { message: '很好！繼續保持', color: 'text-blue-600', icon: '👍' };
    if (accuracy >= 60) return { message: '不錯，還有進步空間', color: 'text-yellow-600', icon: '💪' };
    return { message: '需要多加練習', color: 'text-orange-600', icon: '📚' };
  };

  const performance = getPerformanceMessage(accuracy);

  const getAccuracyColor = (accuracy: number) => {
    if (accuracy >= 90) return 'text-green-600';
    if (accuracy >= 75) return 'text-blue-600';
    if (accuracy >= 60) return 'text-yellow-600';
    return 'text-orange-600';
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="max-w-2xl mx-auto space-y-6"
    >
      {/* Header */}
      <div className="text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full flex items-center justify-center text-3xl"
        >
          <Trophy className="w-10 h-10 text-white" />
        </motion.div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">練習完成！</h1>
        <p className="text-gray-600">
          {prepositionType ? `${prepositionType.toUpperCase()} 介系詞練習結果` : '練習結果'}
        </p>
      </div>

      {/* Overall Stats */}
      <div className="card">
        <div className="text-center mb-6">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3 }}
            className={`text-6xl font-bold ${getAccuracyColor(accuracy)} mb-2`}
          >
            {accuracy}%
          </motion.div>
          <div className={`text-lg ${performance.color} flex items-center justify-center space-x-2`}>
            <span>{performance.icon}</span>
            <span>{performance.message}</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <Target className="w-6 h-6 mx-auto mb-2 text-primary-600" />
            <div className="text-2xl font-bold text-gray-900">{correctAnswers}/{totalQuestions}</div>
            <div className="text-sm text-gray-600">正確答題</div>
          </div>
          
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <Clock className="w-6 h-6 mx-auto mb-2 text-green-600" />
            <div className="text-2xl font-bold text-gray-900">{totalTime}s</div>
            <div className="text-sm text-gray-600">總用時</div>
          </div>
          
          <div className="text-center p-4 bg-gray-50 rounded-lg">
            <ArrowRight className="w-6 h-6 mx-auto mb-2 text-blue-600" />
            <div className="text-2xl font-bold text-gray-900">{averageTime}s</div>
            <div className="text-sm text-gray-600">平均用時</div>
          </div>
        </div>
      </div>

      {/* Detailed Results */}
      <div className="card">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">詳細結果</h2>
        <div className="space-y-3">
          {answers.map((answer, index) => (
            <motion.div
              key={answer.questionId}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
              className={`flex items-center justify-between p-3 rounded-lg ${
                answer.isCorrect ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold ${
                  answer.isCorrect ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
                }`}>
                  {index + 1}
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-900">
                    您的答案: {answer.userAnswer.toUpperCase()}
                    {!answer.isCorrect && (
                      <span className="text-gray-600 ml-2">
                        (正確答案: {answer.correctAnswer.toUpperCase()})
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-gray-600">
                    用時: {Math.round(answer.timeTaken / 1000)}秒
                  </div>
                </div>
              </div>
              <div className={`text-lg ${answer.isCorrect ? 'text-green-600' : 'text-red-600'}`}>
                {answer.isCorrect ? '✓' : '✗'}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4">
        <motion.button
          onClick={onRetry}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="btn-secondary flex items-center justify-center space-x-2 flex-1"
        >
          <RefreshCw className="w-4 h-4" />
          <span>再做一次</span>
        </motion.button>
        
        <motion.button
          onClick={() => navigate('/')}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="btn-primary flex items-center justify-center space-x-2 flex-1"
        >
          <Home className="w-4 h-4" />
          <span>回到首頁</span>
        </motion.button>
      </div>

      {/* Recommendations */}
      {accuracy < 75 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="card bg-blue-50 border border-blue-200"
        >
          <h3 className="font-semibold text-blue-900 mb-2">💡 學習建議</h3>
          <p className="text-blue-800 text-sm mb-3">
            您在這次練習中還有進步空間。建議您：
          </p>
          <ul className="text-blue-800 text-sm space-y-1 list-disc list-inside">
            <li>重新閱讀相關介系詞的用法規則</li>
            <li>多做幾次練習鞏固記憶</li>
            <li>特別注意答錯的題目類型</li>
            <li>在日常工作中有意識地運用所學介系詞</li>
          </ul>
        </motion.div>
      )}
    </motion.div>
  );
};

export default PracticeResults;