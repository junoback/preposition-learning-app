import React from 'react';
import { motion } from 'framer-motion';
import Layout from '../../components/layout/Layout';
import PrepositionCard from '../../components/ui/PrepositionCard';
import { PrepositionType } from '../../types';

const LearningPage: React.FC = () => {
  const prepositions: Array<{
    preposition: PrepositionType;
    title: string;
    description: string;
    color: string;
  }> = [
    {
      preposition: 'in',
      title: '介系詞 IN',
      description: '表示在某個範圍內、領域中、或特定環境下的狀態',
      color: 'bg-blue-500'
    },
    {
      preposition: 'on',
      title: '介系詞 ON',
      description: '表示在表面上、關於某個主題、或在具體日期',
      color: 'bg-green-500'
    },
    {
      preposition: 'at',
      title: '介系詞 AT',
      description: '表示在具體地點、時間點、或在某種狀態下',
      color: 'bg-purple-500'
    },
    {
      preposition: 'with',
      title: '介系詞 WITH',
      description: '表示陪伴、使用工具、或具有某種特徵',
      color: 'bg-yellow-500'
    },
    {
      preposition: 'for',
      title: '介系詞 FOR',
      description: '表示目的、受益者、期間、或原因',
      color: 'bg-red-500'
    },
    {
      preposition: 'by',
      title: '介系詞 BY',
      description: '表示方法、截止時間、被動語態中的動作執行者',
      color: 'bg-indigo-500'
    }
  ];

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
          <h1 className="text-3xl font-bold text-gray-900 mb-4">介系詞學習中心</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            掌握英語中最重要的5個介系詞。每個介系詞都包含詳細的用法說明、真實例句和常見錯誤分析，
            幫助您在職場英語中準確使用介系詞。
          </p>
        </div>

        {/* Statistics Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="bg-gradient-to-r from-primary-50 to-accent-50 rounded-xl p-6"
        >
          <h2 className="text-lg font-semibold text-gray-900 mb-4">學習進度一覽</h2>
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
            {prepositions.map((prep, index) => (
              <div key={prep.preposition} className="text-center">
                <div className={`w-12 h-12 mx-auto mb-2 rounded-full ${prep.color} bg-opacity-20 flex items-center justify-center`}>
                  <span className={`font-bold ${prep.color.replace('bg-', 'text-')}`}>
                    {prep.preposition.toUpperCase()}
                  </span>
                </div>
                <div className="text-sm text-gray-600">待學習</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Preposition Cards */}
        <div>
          <h2 className="text-xl font-semibold text-gray-900 mb-6">選擇要學習的介系詞</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {prepositions.map((prep, index) => (
              <PrepositionCard
                key={prep.preposition}
                preposition={prep.preposition}
                title={prep.title}
                description={prep.description}
                color={prep.color}
                index={index}
              />
            ))}
          </div>
        </div>

        {/* Learning Tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.3 }}
          className="card"
        >
          <h2 className="text-xl font-semibold text-gray-900 mb-4">學習建議</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-medium text-gray-900 mb-2">📚 系統性學習</h3>
              <p className="text-gray-600 text-sm">
                建議按順序學習每個介系詞，先理解基本用法規則，再通過例句加深理解。
              </p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 mb-2">🎯 重複練習</h3>
              <p className="text-gray-600 text-sm">
                學完每個介系詞後，立即進行練習測試，鞏固記憶效果。
              </p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 mb-2">💼 職場應用</h3>
              <p className="text-gray-600 text-sm">
                注意每個例句的職場情境，幫助您在實際工作中正確使用。
              </p>
            </div>
            <div>
              <h3 className="font-medium text-gray-900 mb-2">📈 追蹤進度</h3>
              <p className="text-gray-600 text-sm">
                定期查看統計頁面，了解自己的學習進度和需要加強的地方。
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </Layout>
  );
};

export default LearningPage;