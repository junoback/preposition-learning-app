import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, Clock, ArrowRight } from 'lucide-react';
import { PrepositionExample, UserAnswer, PrepositionType } from '../../types';
import { useAppContext } from '../../contexts/AppContext';

interface QuizComponentProps {
  questions: PrepositionExample[];
  onComplete: (answers: UserAnswer[]) => void;
  prepositionType?: PrepositionType;
}

const QuizComponent: React.FC<QuizComponentProps> = ({
  questions,
  onComplete,
  prepositionType
}) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string>('');
  const [showResult, setShowResult] = useState(false);
  const [userAnswers, setUserAnswers] = useState<UserAnswer[]>([]);
  const [startTime, setStartTime] = useState<number>(Date.now());
  const [questionStartTime, setQuestionStartTime] = useState<number>(Date.now());
  const { dispatch } = useAppContext();

  const currentQuestion = questions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === questions.length - 1;

  // Generate answer options from current question and alternatives
  const getAnswerOptions = (question: PrepositionExample): string[] => {
    const correctAnswer = question.answer;
    const alternatives = Object.keys(question.alternatives);
    const options = [correctAnswer, ...alternatives.slice(0, 3)];
    
    // Shuffle options
    return options.sort(() => Math.random() - 0.5);
  };

  const [answerOptions] = useState<string[]>(() => getAnswerOptions(currentQuestion));

  useEffect(() => {
    setQuestionStartTime(Date.now());
  }, [currentQuestionIndex]);

  const handleAnswerSelect = (answer: string) => {
    setSelectedAnswer(answer);
  };

  const handleSubmitAnswer = () => {
    if (!selectedAnswer) return;

    const timeTaken = Date.now() - questionStartTime;
    const isCorrect = selectedAnswer === currentQuestion.answer;
    
    const userAnswer: UserAnswer = {
      questionId: currentQuestion.id,
      userAnswer: selectedAnswer,
      correctAnswer: currentQuestion.answer,
      isCorrect,
      timestamp: new Date().toISOString(),
      timeTaken,
      preposition: currentQuestion.answer as PrepositionType
    };

    // Add to context
    dispatch({ type: 'ADD_ANSWER', payload: userAnswer });
    
    const newAnswers = [...userAnswers, userAnswer];
    setUserAnswers(newAnswers);
    setShowResult(true);

    // Auto-advance after showing result
    setTimeout(() => {
      if (isLastQuestion) {
        onComplete(newAnswers);
      } else {
        setCurrentQuestionIndex(prev => prev + 1);
        setSelectedAnswer('');
        setShowResult(false);
      }
    }, 2000);
  };

  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>題目 {currentQuestionIndex + 1} / {questions.length}</span>
          <span className="flex items-center space-x-1">
            <Clock className="w-4 h-4" />
            <span>{Math.floor((Date.now() - startTime) / 1000)}s</span>
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <motion.div
            className="bg-primary-600 h-2 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      {/* Question Card */}
      <motion.div
        key={currentQuestionIndex}
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -50 }}
        className="card space-y-6"
      >
        {/* Scenario Badge */}
        <div className="flex items-center justify-between">
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
            currentQuestion.scenario === 'interview' ? 'bg-blue-100 text-blue-800' :
            currentQuestion.scenario === 'meeting' ? 'bg-green-100 text-green-800' :
            currentQuestion.scenario === 'email' ? 'bg-purple-100 text-purple-800' :
            currentQuestion.scenario === 'presentation' ? 'bg-orange-100 text-orange-800' :
            'bg-gray-100 text-gray-800'
          }`}>
            {currentQuestion.scenario === 'interview' ? '面試情境' :
             currentQuestion.scenario === 'meeting' ? '會議情境' :
             currentQuestion.scenario === 'email' ? '郵件情境' :
             currentQuestion.scenario === 'presentation' ? '簡報情境' :
             '一般情境'}
          </span>
          
          <span className={`px-3 py-1 rounded-full text-sm font-medium ${
            currentQuestion.difficulty === 'beginner' ? 'bg-green-100 text-green-800' :
            currentQuestion.difficulty === 'intermediate' ? 'bg-yellow-100 text-yellow-800' :
            'bg-red-100 text-red-800'
          }`}>
            {currentQuestion.difficulty === 'beginner' ? '初級' :
             currentQuestion.difficulty === 'intermediate' ? '中級' : '高級'}
          </span>
        </div>

        {/* Question */}
        <div>
          <h2 className="text-lg font-medium text-gray-900 mb-4">
            請選擇正確的介系詞填入空格：
          </h2>
          <div className="bg-gray-50 p-6 rounded-lg">
            <p className="text-xl text-gray-900 leading-relaxed">
              {currentQuestion.sentence.split('___').map((part, i) => (
                <span key={i}>
                  {part}
                  {i < currentQuestion.sentence.split('___').length - 1 && (
                    <span className="mx-2 px-3 py-1 bg-white border-2 border-dashed border-primary-300 rounded text-primary-600 font-medium">
                      ___
                    </span>
                  )}
                </span>
              ))}
            </p>
          </div>
        </div>

        {/* Answer Options */}
        <div className="grid grid-cols-2 gap-4">
          {answerOptions.map((option, index) => (
            <motion.button
              key={option}
              onClick={() => handleAnswerSelect(option)}
              disabled={showResult}
              whileHover={{ scale: showResult ? 1 : 1.02 }}
              whileTap={{ scale: showResult ? 1 : 0.98 }}
              className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                selectedAnswer === option
                  ? showResult
                    ? option === currentQuestion.answer
                      ? 'border-green-500 bg-green-50 text-green-800'
                      : 'border-red-500 bg-red-50 text-red-800'
                    : 'border-primary-500 bg-primary-50 text-primary-800'
                  : showResult && option === currentQuestion.answer
                  ? 'border-green-500 bg-green-50 text-green-800'
                  : 'border-gray-200 bg-white text-gray-700 hover:border-primary-300'
              }`}
            >
              <span className="font-medium text-lg">{option.toUpperCase()}</span>
              
              {/* Result icons */}
              <AnimatePresence>
                {showResult && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mt-2"
                  >
                    {option === currentQuestion.answer ? (
                      <CheckCircle className="w-5 h-5 mx-auto text-green-600" />
                    ) : selectedAnswer === option ? (
                      <XCircle className="w-5 h-5 mx-auto text-red-600" />
                    ) : null}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          ))}
        </div>

        {/* Result Explanation */}
        <AnimatePresence>
          {showResult && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-4 rounded-lg ${
                selectedAnswer === currentQuestion.answer
                  ? 'bg-green-50 border border-green-200'
                  : 'bg-red-50 border border-red-200'
              }`}
            >
              <div className="flex items-start space-x-3">
                {selectedAnswer === currentQuestion.answer ? (
                  <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                ) : (
                  <XCircle className="w-5 h-5 text-red-600 mt-0.5" />
                )}
                <div>
                  <p className={`font-medium ${
                    selectedAnswer === currentQuestion.answer ? 'text-green-800' : 'text-red-800'
                  }`}>
                    {selectedAnswer === currentQuestion.answer ? '答對了！' : '答錯了'}
                  </p>
                  <p className="text-gray-700 text-sm mt-1">
                    {currentQuestion.explanation}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Submit Button */}
        {!showResult && (
          <motion.button
            onClick={handleSubmitAnswer}
            disabled={!selectedAnswer}
            whileHover={{ scale: selectedAnswer ? 1.02 : 1 }}
            whileTap={{ scale: selectedAnswer ? 0.98 : 1 }}
            className={`w-full py-3 rounded-lg font-medium transition-all duration-200 ${
              selectedAnswer
                ? 'bg-primary-600 hover:bg-primary-700 text-white'
                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
            }`}
          >
            {isLastQuestion ? '完成練習' : '下一題'}
            <ArrowRight className="w-4 h-4 inline ml-2" />
          </motion.button>
        )}
      </motion.div>
    </div>
  );
};

export default QuizComponent;