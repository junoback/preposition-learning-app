import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useAppContext } from '../../contexts/AppContext';
import { PrepositionType } from '../../types';

const PrepositionChart: React.FC = () => {
  const { state } = useAppContext();
  const { userProgress } = state;

  const prepositionData = Object.entries(userProgress.prepositionStats).map(([prep, stats]) => ({
    preposition: prep.toUpperCase(),
    accuracy: stats.total > 0 ? Math.round((stats.correct / stats.total) * 100) : 0,
    total: stats.total,
    correct: stats.correct,
    incorrect: stats.total - stats.correct,
  }));

  const getBarColor = (accuracy: number) => {
    if (accuracy >= 90) return '#10B981'; // green-500
    if (accuracy >= 75) return '#3B82F6'; // blue-500
    if (accuracy >= 60) return '#F59E0B'; // amber-500
    return '#EF4444'; // red-500
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-white p-4 rounded-lg shadow-lg border">
          <p className="font-semibold text-lg mb-2">{label}</p>
          <div className="space-y-1 text-sm">
            <p className="text-green-600">正確: {data.correct}</p>
            <p className="text-red-600">錯誤: {data.incorrect}</p>
            <p className="text-gray-600">總題數: {data.total}</p>
            <p className="font-medium">準確率: {data.accuracy}%</p>
          </div>
        </div>
      );
    }
    return null;
  };

  const CustomBar = (props: any) => {
    const { payload, ...rest } = props;
    return (
      <Bar
        {...rest}
        fill={getBarColor(payload.accuracy)}
        radius={[4, 4, 0, 0]}
      />
    );
  };

  const hasData = prepositionData.some(item => item.total > 0);

  if (!hasData) {
    return (
      <div className="h-64 flex items-center justify-center text-gray-500">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
            📈
          </div>
          <p>尚未有練習記錄</p>
          <p className="text-sm">開始練習各個介系詞後將顯示表現統計</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={prepositionData}
          margin={{
            top: 5,
            right: 30,
            left: 20,
            bottom: 5,
          }}
          animationBegin={0}
          animationDuration={800}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
          <XAxis 
            dataKey="preposition" 
            tick={{ fontSize: 12 }}
            stroke="#6B7280"
          />
          <YAxis 
            domain={[0, 100]}
            tick={{ fontSize: 12 }}
            stroke="#6B7280"
            label={{ 
              value: '準確率 (%)', 
              angle: -90, 
              position: 'insideLeft',
              style: { textAnchor: 'middle', fontSize: '12px', fill: '#6B7280' }
            }}
          />
          <Tooltip content={<CustomTooltip />} />
          <Bar
            dataKey="accuracy"
            shape={<CustomBar />}
            animationBegin={0}
            animationDuration={800}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default PrepositionChart;