import React, { useState, useEffect } from 'react';
import { RefreshCw, CheckCircle2, XCircle, Brain } from 'lucide-react';
import { generateProblem } from '../utils/quizGenerator';
import { solveProblem } from '../utils/mathSolver';
import Explanation from './Explanation';

const Quiz = () => {
  const [currentProblem, setCurrentProblem] = useState(null);
  const [userAnswer, setUserAnswer] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [showExplanation, setShowExplanation] = useState(false);

  const loadNewProblem = () => {
    setCurrentProblem(generateProblem());
    setUserAnswer('');
    setFeedback(null);
    setShowExplanation(false);
  };

  useEffect(() => {
    loadNewProblem();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!userAnswer || !currentProblem) return;

    // Solve user answer and expected answer to compare results
    const userResult = solveProblem(userAnswer);
    const expectedResult = solveProblem(currentProblem.expectedExpression);

    if (userResult.error) {
      setFeedback({ type: 'error', message: 'Invalid math expression. Try again.' });
      return;
    }

    const isCorrect = Math.abs(parseFloat(userResult.result) - parseFloat(expectedResult.result)) < 0.001;

    setFeedback({
      type: isCorrect ? 'success' : 'wrong',
      message: isCorrect ? 'Excellent! That is correct.' : 'Not quite. Try again or view the explanation.',
      result: userResult
    });

    if (isCorrect) {
      setShowExplanation(true);
    }
  };

  if (!currentProblem) return null;

  return (
    <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-200">
      <div className="flex items-center gap-2 mb-6 text-blue-600">
        <Brain size={24} />
        <h2 className="text-xl font-bold uppercase tracking-wide">Practice Mode</h2>
      </div>

      <div className="bg-blue-50 border border-blue-100 p-6 rounded-xl mb-8">
        <p className="text-lg font-medium text-blue-900 leading-relaxed">
          {currentProblem.question}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Your Answer (Expression or Value)</label>
          <input
            type="text"
            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-mono"
            placeholder="e.g. 78.54 or 2 * 3.14 * 5"
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            disabled={feedback?.type === 'success'}
          />
        </div>

        <div className="flex gap-3">
          <button
            type="submit"
            className="flex-grow bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50"
            disabled={feedback?.type === 'success'}
          >
            Check Answer
          </button>
          <button
            type="button"
            onClick={loadNewProblem}
            className="px-4 py-3 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors"
            title="Next Problem"
          >
            <RefreshCw size={20} />
          </button>
        </div>
      </form>

      {feedback && (
        <div className={`mt-6 p-4 rounded-lg flex items-start gap-3 border ${
          feedback.type === 'success' ? 'bg-green-50 border-green-100 text-green-800' :
          feedback.type === 'error' ? 'bg-amber-50 border-amber-100 text-amber-800' :
          'bg-red-50 border-red-100 text-red-800'
        }`}>
          {feedback.type === 'success' ? <CheckCircle2 className="mt-1" size={20} /> :
           feedback.type === 'error' ? <Brain className="mt-1 text-amber-600" size={20} /> :
           <XCircle className="mt-1" size={20} />}
          <div>
            <p className="font-semibold">{feedback.message}</p>
            {!showExplanation && feedback.type === 'wrong' && (
              <button
                onClick={() => setShowExplanation(true)}
                className="text-sm font-bold underline mt-1"
              >
                Show Explanation
              </button>
            )}
          </div>
        </div>
      )}

      {showExplanation && (
        <div className="mt-8 pt-8 border-t border-gray-100">
          <h3 className="font-bold text-gray-800 mb-4">Learning Insights</h3>
          <Explanation details={solveProblem(currentProblem.expectedExpression).details} />
          {feedback?.type === 'success' && (
            <button
              onClick={loadNewProblem}
              className="mt-6 w-full py-3 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 transition-colors"
            >
              Next Challenge
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default Quiz;
