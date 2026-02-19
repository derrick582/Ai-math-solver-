import React from 'react';
import { Send, AlertCircle, CheckCircle2 } from 'lucide-react';
import Explanation from './Explanation';

const Solver = ({ input, setInput, handleSolve, result }) => {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
      <form onSubmit={handleSolve} className="space-y-4">
        <div>
          <label htmlFor="problem" className="block text-sm font-medium text-gray-700 mb-1">
            Enter your mathematical problem
          </label>
          <div className="relative">
            <input
              id="problem"
              type="text"
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-mono"
              placeholder="e.g. 2 + 2 or area of circle with r=5"
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
            <button
              type="submit"
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </form>

      {result && (
        <div className={`mt-6 p-4 rounded-lg border ${result.error ? 'bg-red-50 border-red-100' : 'bg-green-50 border-green-100'}`}>
          <div className="flex items-start gap-3">
            {result.error ? (
              <AlertCircle className="text-red-600 mt-1" size={20} />
            ) : (
              <CheckCircle2 className="text-green-600 mt-1" size={20} />
            )}
            <div className="flex-grow">
              <h3 className={`font-semibold ${result.error ? 'text-red-800' : 'text-green-800'}`}>
                {result.error ? 'Error' : 'Solution'}
              </h3>
              {result.error ? (
                <p className="text-red-700 text-sm mt-1">{result.error}</p>
              ) : (
                <div className="mt-2">
                  <div className="text-[10px] text-green-600 uppercase font-bold tracking-wider mb-1">Expression</div>
                  <div className="font-mono text-gray-700 bg-white/50 p-2 rounded border border-green-200 mb-3 text-sm">
                    {result.expression}
                  </div>
                  <div className="text-[10px] text-green-600 uppercase font-bold tracking-wider mb-1">Result</div>
                  <div className="text-3xl font-bold text-green-900 font-mono break-all">
                    {result.result}
                  </div>
                </div>
              )}
            </div>
          </div>
          {!result.error && result.details && (
            <div className="mt-4 pt-4 border-t border-green-100">
              <Explanation details={result.details} />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Solver;
