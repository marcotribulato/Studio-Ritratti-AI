import React from 'react';

export const Loader: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="relative w-16 h-16 mb-4">
        <div className="absolute top-0 left-0 w-full h-full border-4 border-indigo-100 rounded-full"></div>
        <div className="absolute top-0 left-0 w-full h-full border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
      </div>
      <h3 className="text-lg font-semibold text-slate-800 animate-pulse">Sviluppo in corso...</h3>
      <p className="text-sm text-slate-500 mt-2">Gemini sta ritoccando la tua foto</p>
    </div>
  );
};