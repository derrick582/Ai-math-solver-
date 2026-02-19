import React from 'react';
import { Lightbulb, ChevronRight } from 'lucide-react';

const Explanation = ({ details }) => {
  if (!details) return null;

  return (
    <div className="mt-6 space-y-4">
      <div className="bg-amber-50 border border-amber-100 p-4 rounded-lg">
        <div className="flex items-center gap-2 mb-2 text-amber-800">
          <Lightbulb size={20} />
          <h3 className="font-semibold text-sm uppercase tracking-wider">How it works</h3>
        </div>
        <p className="text-amber-900 text-sm leading-relaxed">
          {details.explanation}
        </p>
      </div>

      <div className="bg-white border border-gray-100 p-4 rounded-lg shadow-inner">
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Step-by-step Solution</h3>
        <div className="space-y-4">
          {details.steps.map((step, index) => (
            <div key={index} className="flex gap-3">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold">
                {index + 1}
              </div>
              <div className="flex-grow pt-0.5 text-sm text-gray-700 font-medium">
                {step}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Explanation;
