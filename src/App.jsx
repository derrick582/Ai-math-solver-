import React, { useState } from 'react';
import { Calculator, Book, History, Trash2, Brain, Sparkles } from 'lucide-react';
import { solveProblem } from './utils/mathSolver';
import { formulas } from './data/formulas';
import FormulaList from './components/FormulaList';
import Solver from './components/Solver';
import Quiz from './components/Quiz';

function App() {
  const [activeTab, setActiveTab] = useState('solver'); // 'solver' or 'practice'
  const [input, setInput] = useState('');
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  const handleSolve = (e) => {
    e?.preventDefault();
    if (!input) return;
    const solution = solveProblem(input);
    setResult(solution);
    if (!solution.error) {
      setHistory(prev => [solution, ...prev].slice(0, 10));
    }
  };

  const selectFormula = (formula) => {
    setActiveTab('solver');
    if (formula.example) {
      setInput(formula.example);
      const solution = solveProblem(formula.example);
      setResult(solution);
      if (!solution.error) {
        setHistory(prev => [solution, ...prev].slice(0, 10));
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans flex flex-col">
      <header className="bg-blue-700 text-white p-4 shadow-lg sticky top-0 z-10">
        <div className="container mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="bg-white p-1.5 rounded-lg">
              <Calculator size={24} className="text-blue-700" />
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tight">MATH<span className="text-blue-200">LEARN</span></h1>
              <p className="text-[10px] font-bold uppercase tracking-widest text-blue-300">Learning Platform</p>
            </div>
          </div>

          <nav className="flex bg-blue-800/50 p-1 rounded-xl self-center md:self-auto">
            <button
              onClick={() => setActiveTab('solver')}
              className={`flex items-center gap-2 px-6 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'solver' ? 'bg-white text-blue-700 shadow-sm' : 'text-blue-100 hover:bg-blue-700'}`}
            >
              <Sparkles size={16} /> Solver
            </button>
            <button
              onClick={() => setActiveTab('practice')}
              className={`flex items-center gap-2 px-6 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'practice' ? 'bg-white text-blue-700 shadow-sm' : 'text-blue-100 hover:bg-blue-700'}`}
            >
              <Brain size={16} /> Practice
            </button>
          </nav>
        </div>
      </header>

      <main className="container mx-auto p-4 md:p-8 flex-grow">
        {activeTab === 'solver' ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <Solver
                input={input}
                setInput={setInput}
                handleSolve={handleSolve}
                result={result}
              />

              <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                <div className="flex items-center gap-2 mb-4">
                  <History size={20} className="text-blue-600" />
                  <h2 className="text-lg font-semibold">History</h2>
                  {history.length > 0 && (
                    <button
                      onClick={() => setHistory([])}
                      className="ml-auto text-sm text-red-500 hover:text-red-700 flex items-center gap-1"
                    >
                      <Trash2 size={14} /> Clear
                    </button>
                  )}
                </div>
                {history.length === 0 ? (
                  <p className="text-gray-500 text-sm font-medium">No recent calculations.</p>
                ) : (
                  <div className="space-y-3">
                    {history.map((item, index) => (
                      <div key={index} className="p-3 bg-gray-50 rounded-lg border border-gray-100 flex justify-between items-center group hover:border-blue-200 transition-colors cursor-pointer" onClick={() => { setInput(item.original); setResult(item); }}>
                        <div>
                          <div className="text-xs text-gray-500 mb-1">{item.original}</div>
                          <div className="font-mono text-blue-700 font-semibold">{item.result}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="space-y-6">
              <FormulaList
                formulas={formulas}
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                onSelect={selectFormula}
              />
            </div>
          </div>
        ) : (
          <div className="max-w-3xl mx-auto">
            <Quiz />
          </div>
        )}
      </main>

      <footer className="mt-auto p-8 text-center text-gray-500 text-sm border-t border-gray-200">
        <p className="font-medium">&copy; 2024 MathLearn Platform</p>
        <p className="text-[10px] mt-1 text-gray-400">Offline Intelligence Enabled • Step-by-Step Learning</p>
      </footer>
    </div>
  );
}

export default App;
