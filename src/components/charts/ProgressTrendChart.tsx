import React, { useMemo } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { useAppContext } from '../../contexts/AppContext';

interface TrendDataPoint {
  date: string;
  accuracy: number;
  questionsAnswered: number;
  cumulativeAccuracy: number;
}

const ProgressTrendChart: React.FC = () => {
  const { state } = useAppContext();
  const { recentAnswers } = state;

  const trendData = useMemo(() => {
    if (recentAnswers.length === 0) return [];

    // Group answers by date
    const answersByDate = recentAnswers.reduce((acc, answer) => {
      const date = new Date(answer.timestamp).toLocaleDateString();
      if (!acc[date]) {
        acc[date] = [];
      }
      acc[date].push(answer);
      return acc;
    }, {} as Record<string, typeof recentAnswers>);

    // Calculate daily stats and running average
    let cumulativeCorrect = 0;
    let cumulativeTotal = 0;

    const data: TrendDataPoint[] = Object.entries(answersByDate)
      .sort(([a], [b]) => new Date(a).getTime() - new Date(b).getTime())
      .map(([date, answers]) => {
        const correct = answers.filter(a => a.isCorrect).length;
        const total = answers.length;
        const dailyAccuracy = total > 0 ? Math.round((correct / total) * 100) : 0;

        cumulativeCorrect += correct;
        cumulativeTotal += total;
        const cumulativeAccuracy = cumulativeTotal > 0 
          ? Math.round((cumulativeCorrect / cumulativeTotal) * 100) 
          : 0;

        return {
          date: new Date(date).toLocaleDateString('zh-TW', { month: 'short', day: 'numeric' }),
          accuracy: dailyAccuracy,
          questionsAnswered: total,
          cumulativeAccuracy,
        };
      });

    return data.slice(-7); // Show last 7 days
  }, [recentAnswers]);

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 rounded-lg shadow-lg border">
          <p className="font-medium mb-2">{label}</p>
          {payload.map((item: any, index: number) => (
            <div key={index} className="flex items-center space-x-2 text-sm">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: item.color }}
              />
              <span>{item.name}: {item.value}%</span>
            </div>
          ))}
          <p className="text-xs text-gray-500 mt-2">
            當日答題: {payload[0]?.payload?.questionsAnswered || 0} 題
          </p>
        </div>
      );
    }
    return null;
  };

  if (trendData.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center text-gray-500">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
            📈
          </div>
          <p>尚無進度趨勢數據</p>
          <p className="text-sm">持續練習後將顯示學習進度趨勢</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={trendData}
          margin={{
            top: 5,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
          <XAxis 
            dataKey="date" 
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
          <Line
            type="monotone"
            dataKey="accuracy"
            stroke="#3B82F6"
            strokeWidth={2}
            dot={{ fill: '#3B82F6', strokeWidth: 2, r: 4 }}
            activeDot={{ r: 6, fill: '#3B82F6' }}
            name="當日準確率"
            animationBegin={0}
            animationDuration={800}
          />
          <Line
            type="monotone"
            dataKey="cumulativeAccuracy"
            stroke="#10B981"
            strokeWidth={2}
            strokeDasharray="5 5"
            dot={{ fill: '#10B981', strokeWidth: 2, r: 3 }}
            activeDot={{ r: 5, fill: '#10B981' }}
            name="累計準確率"
            animationBegin={200}
            animationDuration={800}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ProgressTrendChart;