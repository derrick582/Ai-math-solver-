import React from 'react';
import { Search, Book } from 'lucide-react';

const FormulaList = ({ formulas, searchTerm, setSearchTerm, onSelect }) => {
  const filteredFormulas = formulas.filter(f =>
    f.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    f.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 flex flex-col max-h-[600px]">
      <div className="flex items-center gap-2 mb-4">
        <Book size={20} className="text-blue-600" />
        <h2 className="text-lg font-semibold">Inbuilt Formulae</h2>
      </div>

      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
        <input
          type="text"
          placeholder="Search formulas..."
          className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="overflow-y-auto flex-grow space-y-4 pr-1">
        {filteredFormulas.map((f) => (
          <div
            key={f.id}
            className="p-4 rounded-lg border border-gray-100 bg-gray-50 hover:border-blue-300 hover:bg-blue-50 transition-colors cursor-pointer group"
            onClick={() => onSelect(f)}
          >
            <div className="flex justify-between items-start mb-1">
              <h3 className="font-semibold text-gray-800 group-hover:text-blue-700 transition-colors text-sm">{f.name}</h3>
              <span className="text-[10px] px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full font-bold uppercase tracking-wider">
                {f.category}
              </span>
            </div>
            <div className="text-sm font-mono text-gray-600 mb-2">{f.formula}</div>
            <p className="text-xs text-gray-500">{f.description}</p>
          </div>
        ))}
        {filteredFormulas.length === 0 && (
          <p className="text-center text-gray-500 py-4">No formulas found.</p>
        )}
      </div>
    </div>
  );
};

export default FormulaList;
