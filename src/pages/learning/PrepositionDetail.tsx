import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Play, BookOpen, AlertCircle, CheckCircle } from 'lucide-react';
import Layout from '../../components/layout/Layout';
import { PrepositionData, PrepositionType } from '../../types';
import { dataLoader } from '../../utils/dataLoader';

const PrepositionDetail: React.FC = () => {
  const { preposition } = useParams<{ preposition: string }>();
  const navigate = useNavigate();
  const [data, setData] = useState<PrepositionData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      if (!preposition) return;
      
      setLoading(true);
      try {
        const prepData = await dataLoader.loadPrepositionData(preposition as PrepositionType);
        setData(prepData);
      } catch (err) {
        setError('無法加載數據，請稍後重試。');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [preposition]);

  const handleStartPractice = () => {
    navigate(`/practice/${preposition}`);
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

  if (error || !data) {
    return (
      <Layout>
        <div className="text-center py-12">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-2">加載失敗</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button onClick={() => navigate('/learn')} className="btn-primary">
            返回學習頁面
          </button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="max-w-4xl mx-auto space-y-8"
      >
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigate('/learn')}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{data.title}</h1>
              <p className="text-gray-600 mt-1">{data.description}</p>
            </div>
          </div>
          
          <motion.button
            onClick={handleStartPractice}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-secondary flex items-center space-x-2"
          >
            <Play className="w-4 h-4" />
            <span>開始練習</span>
          </motion.button>
        </div>

        {/* Usage Rules */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="card"
        >
          <div className="flex items-center space-x-3 mb-4">
            <BookOpen className="w-6 h-6 text-primary-600" />
            <h2 className="text-xl font-semibold text-gray-900">用法規則</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.rules.map((rule, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.2 + index * 0.1 }}
                className="flex items-start space-x-3 p-4 bg-gray-50 rounded-lg"
              >
                <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                <p className="text-gray-700 text-sm">{rule}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Examples */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
          className="card"
        >
          <h2 className="text-xl font-semibold text-gray-900 mb-6">實用例句</h2>
          
          <div className="space-y-6">
            {data.examples.map((example, index) => (
              <motion.div
                key={example.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.3 + index * 0.1 }}
                className="border border-gray-200 rounded-lg p-6"
              >
                {/* Scenario badge */}
                <div className="flex items-center justify-between mb-3">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    example.scenario === 'interview' ? 'bg-blue-100 text-blue-800' :
                    example.scenario === 'meeting' ? 'bg-green-100 text-green-800' :
                    example.scenario === 'email' ? 'bg-purple-100 text-purple-800' :
                    example.scenario === 'presentation' ? 'bg-orange-100 text-orange-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {example.scenario === 'interview' ? '面試' :
                     example.scenario === 'meeting' ? '會議' :
                     example.scenario === 'email' ? '郵件' :
                     example.scenario === 'presentation' ? '簡報' :
                     '一般'}
                  </span>
                  
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    example.difficulty === 'beginner' ? 'bg-green-100 text-green-800' :
                    example.difficulty === 'intermediate' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {example.difficulty === 'beginner' ? '初級' :
                     example.difficulty === 'intermediate' ? '中級' : '高級'}
                  </span>
                </div>

                {/* Sentence */}
                <div className="mb-4">
                  <p className="text-lg text-gray-900 mb-2">
                    {example.sentence.split('___').map((part, i) => (
                      <span key={i}>
                        {part}
                        {i < example.sentence.split('___').length - 1 && (
                          <span className="font-bold text-primary-600 bg-primary-50 px-2 py-1 rounded">
                            {example.answer}
                          </span>
                        )}
                      </span>
                    ))}
                  </p>
                  <p className="text-sm text-gray-600">{example.explanation}</p>
                </div>

                {/* Alternatives */}
                <div className="bg-gray-50 rounded-lg p-4">
                  <h4 className="text-sm font-medium text-gray-700 mb-2">常見錯誤選項：</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {Object.entries(example.alternatives).map(([prep, reason]) => (
                      <div key={prep} className="text-sm">
                        <span className="font-medium text-red-600">{prep}:</span>
                        <span className="text-gray-600 ml-1">{reason}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Common Mistakes */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.4 }}
          className="card"
        >
          <div className="flex items-center space-x-3 mb-4">
            <AlertCircle className="w-6 h-6 text-amber-600" />
            <h2 className="text-xl font-semibold text-gray-900">常見錯誤</h2>
          </div>
          
          <div className="space-y-3">
            {data.commonMistakes.map((mistake, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: 0.5 + index * 0.1 }}
                className="flex items-start space-x-3 p-4 bg-amber-50 border border-amber-200 rounded-lg"
              >
                <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
                <p className="text-amber-800 text-sm">{mistake}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Call to action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.5 }}
          className="text-center py-8"
        >
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            準備好測試您的理解了嗎？
          </h3>
          <motion.button
            onClick={handleStartPractice}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary text-lg px-8 py-3"
          >
            開始 {data.preposition.toUpperCase()} 練習
          </motion.button>
        </motion.div>
      </motion.div>
    </Layout>
  );
};

export default PrepositionDetail;