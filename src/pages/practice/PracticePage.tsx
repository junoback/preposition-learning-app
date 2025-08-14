import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Play, ArrowLeft, Shuffle, Target } from 'lucide-react';
import Layout from '../../components/layout/Layout';
import QuizComponent from '../../components/ui/QuizComponent';
import PracticeResults from '../../components/ui/PracticeResults';
import { PrepositionExample, UserAnswer, PrepositionType, PrepositionData } from '../../types';
import { dataLoader } from '../../utils/dataLoader';
import { useAppContext } from '../../contexts/AppContext';

type PracticeMode = 'selection' | 'quiz' | 'results';

const PracticePage: React.FC = () => {
  const { preposition } = useParams<{ preposition: string }>();
  const navigate = useNavigate();
  const { dispatch } = useAppContext();
  
  const [mode, setMode] = useState<PracticeMode>('selection');
  const [questions, setQuestions] = useState<PrepositionExample[]>([]);
  const [results, setResults] = useState<UserAnswer[]>([]);
  const [loading, setLoading] = useState(false);

  // If specific preposition is provided, load its questions
  useEffect(() => {
    if (preposition && mode === 'selection') {
      loadPrepositionQuestions(preposition as PrepositionType);
    }
  }, [preposition, mode]);

  const loadPrepositionQuestions = async (prep: PrepositionType) => {
    setLoading(true);
    try {
      const data: PrepositionData = await dataLoader.loadPrepositionData(prep);
      setQuestions(shuffleArray(data.examples));
      setMode('quiz');
    } catch (error) {
      console.error('Error loading questions:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadMixedQuestions = async () => {
    setLoading(true);
    try {
      const allData = await dataLoader.loadAllPrepositions();
      const allQuestions = allData.flatMap(data => data.examples);
      const selectedQuestions = shuffleArray(allQuestions).slice(0, 10);
      setQuestions(selectedQuestions);
      setMode('quiz');
    } catch (error) {
      console.error('Error loading mixed questions:', error);
    } finally {
      setLoading(false);
    }
  };

  const shuffleArray = <T,>(array: T[]): T[] => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  const handleQuizComplete = (answers: UserAnswer[]) => {
    setResults(answers);
    setMode('results');
    dispatch({ type: 'END_SESSION' });
  };

  const handleRetry = () => {
    setResults([]);
    if (preposition) {
      loadPrepositionQuestions(preposition as PrepositionType);
    } else {
      setMode('selection');
    }
  };

  const handleBackToSelection = () => {
    if (preposition) {
      navigate('/practice');
    } else {
      setMode('selection');
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="flex items-center justify-center min-h-96">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-600"></div>
        </div>
      </Layout>
    );
  }

  if (mode === 'quiz') {
    return (
      <Layout>
        <div className="space-y-6">
          {/* Back button */}
          <button
            onClick={handleBackToSelection}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>返回練習選擇</span>
          </button>
          
          <QuizComponent 
            questions={questions}
            onComplete={handleQuizComplete}
            prepositionType={preposition as PrepositionType}
          />
        </div>
      </Layout>
    );
  }

  if (mode === 'results') {
    return (
      <Layout>
        <PracticeResults
          answers={results}
          prepositionType={preposition as PrepositionType}
          onRetry={handleRetry}
        />
      </Layout>
    );
  }

  // Practice mode selection
  return (
    <Layout>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="space-y-8"
      >
        {/* Header */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">智能練習系統</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            通過多樣化的練習模式提升您的介系詞運用能力。
            系統會根據您的答題情況提供個人化的學習建議。
          </p>
        </div>

        {/* Practice Options */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Specific Preposition Practice */}
          <motion.div
            whileHover={{ scale: 1.02, y: -5 }}
            className="card cursor-pointer group"
            onClick={() => navigate('/learn')}
          >
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <Target className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                  單項練習
                </h3>
                <p className="text-sm text-gray-600">針對特定介系詞</p>
              </div>
            </div>
            <p className="text-gray-600 text-sm mb-4">
              選擇特定的介系詞進行集中練習，深入理解其用法規則。
            </p>
            <div className="flex items-center text-blue-600 text-sm font-medium">
              <span>選擇介系詞</span>
              <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
            </div>
          </motion.div>

          {/* Mixed Practice */}
          <motion.div
            whileHover={{ scale: 1.02, y: -5 }}
            className="card cursor-pointer group"
            onClick={loadMixedQuestions}
          >
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <Shuffle className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-green-600 transition-colors">
                  綜合練習
                </h3>
                <p className="text-sm text-gray-600">隨機混合題目</p>
              </div>
            </div>
            <p className="text-gray-600 text-sm mb-4">
              混合所有介系詞的題目，測試您的整體掌握程度。
            </p>
            <div className="flex items-center text-green-600 text-sm font-medium">
              <Play className="w-4 h-4 mr-2" />
              <span>開始挑戰</span>
            </div>
          </motion.div>

          {/* Quick Practice */}
          <motion.div
            whileHover={{ scale: 1.02, y: -5 }}
            className="card cursor-pointer group"
          >
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <Target className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-orange-600 transition-colors">
                  快速練習
                </h3>
                <p className="text-sm text-gray-600">5分鐘挑戰</p>
              </div>
            </div>
            <p className="text-gray-600 text-sm mb-4">
              短時間內完成練習，適合碎片時間學習。
            </p>
            <div className="flex items-center text-orange-600 text-sm font-medium">
              <span>即將推出</span>
            </div>
          </motion.div>
        </div>

        {/* Individual Preposition Quick Access */}
        {!preposition && (
          <div>
            <h2 className="text-xl font-semibold text-gray-900 mb-6">單項介系詞練習</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {(['in', 'on', 'at', 'with', 'for', 'by'] as PrepositionType[]).map((prep, index) => (
                <motion.button
                  key={prep}
                  onClick={() => loadPrepositionQuestions(prep)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="card text-center p-6 cursor-pointer hover:shadow-lg transition-shadow"
                >
                  <div className="text-2xl font-bold text-primary-600 mb-2">
                    {prep.toUpperCase()}
                  </div>
                  <p className="text-sm text-gray-600">開始練習</p>
                </motion.button>
              ))}
            </div>
          </div>
        )}

        {/* Tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="card bg-gradient-to-r from-primary-50 to-accent-50"
        >
          <h2 className="text-lg font-semibold text-gray-900 mb-4">💡 練習小貼士</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
            <div>
              <strong>集中注意力：</strong> 在安靜的環境中練習，避免分心。
            </div>
            <div>
              <strong>理解語境：</strong> 注意每個句子的職場情境和使用場合。
            </div>
            <div>
              <strong>分析錯誤：</strong> 答錯後仔細閱讀解釋，理解正確用法。
            </div>
            <div>
              <strong>定期復習：</strong> 建議每天練習10-15分鐘，保持學習習慣。
            </div>
          </div>
        </motion.div>
      </motion.div>
    </Layout>
  );
};

export default PracticePage;