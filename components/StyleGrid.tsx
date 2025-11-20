import React from 'react';
import { STYLE_PRESETS } from '../constants';
import { StyleOption } from '../types';

interface StyleGridProps {
  selectedStyleId: string | null;
  onSelect: (style: StyleOption) => void;
}

export const StyleGrid: React.FC<StyleGridProps> = ({ selectedStyleId, onSelect }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {STYLE_PRESETS.map((style) => {
        const isSelected = selectedStyleId === style.id;
        return (
          <button
            key={style.id}
            onClick={() => onSelect(style)}
            className={`
              relative p-4 rounded-xl text-left transition-all duration-200 border-2
              ${isSelected 
                ? 'border-indigo-600 bg-white shadow-md ring-2 ring-indigo-100' 
                : 'border-transparent bg-white hover:border-slate-200 shadow-sm hover:shadow'
              }
            `}
          >
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-xl mb-3 ${style.color}`}>
              {style.icon}
            </div>
            <h4 className="font-semibold text-slate-900 mb-1">{style.label}</h4>
            <p className="text-xs text-slate-500 leading-relaxed">{style.description}</p>
            
            {isSelected && (
              <div className="absolute top-4 right-4 text-indigo-600">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
};