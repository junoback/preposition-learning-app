import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './contexts/AppContext';
import Dashboard from './pages/dashboard/Dashboard';
import LearningPage from './pages/learning/LearningPage';
import PrepositionDetail from './pages/learning/PrepositionDetail';
import PracticePage from './pages/practice/PracticePage';
import StatisticsPage from './pages/statistics/StatisticsPage';

function App() {
  return (
    <AppProvider>
      <Router>
        <div className="App">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/learn" element={<LearningPage />} />
            <Route path="/learn/:preposition" element={<PrepositionDetail />} />
            <Route path="/practice" element={<PracticePage />} />
            <Route path="/practice/:preposition" element={<PracticePage />} />
            <Route path="/stats" element={<StatisticsPage />} />
          </Routes>
        </div>
      </Router>
    </AppProvider>
  );
}

export default App;
