
import React from 'react';
import { CalculationRecord } from '../types';

interface HistoryListProps {
  history: CalculationRecord[];
  onClear: () => void;
  isDark: boolean;
}

export const HistoryList: React.FC<HistoryListProps> = ({ history, onClear, isDark }) => {
  return (
    <div className={`rounded-2xl p-6 border h-full flex flex-col transition-all duration-300 shadow-xl ${
      isDark 
        ? 'bg-slate-800/50 backdrop-blur-md border-slate-700 shadow-slate-950/50' 
        : 'bg-white/70 backdrop-blur-md border-slate-200 shadow-slate-200/50'
    }`}>
      <div className="flex justify-between items-center mb-4">
        <h2 className={`text-xl font-bold transition-colors ${isDark ? 'text-white' : 'text-slate-900'}`}>Riwayat</h2>
        {history.length > 0 && (
          <button 
            onClick={onClear}
            className={`text-xs transition-colors uppercase tracking-wider font-semibold hover:text-red-400 ${
              isDark ? 'text-slate-400' : 'text-slate-500'
            }`}
          >
            Hapus Semua
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar">
        {history.length === 0 ? (
          <div className={`h-full flex flex-col items-center justify-center space-y-2 opacity-60 transition-colors ${
            isDark ? 'text-slate-500' : 'text-slate-400'
          }`}>
            <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-sm">Belum ada riwayat</p>
          </div>
        ) : (
          history.map((item) => (
            <div 
              key={item.id} 
              className={`p-3 rounded-xl border transition-all group ${
                isDark 
                  ? 'bg-slate-900/50 border-slate-700/50 hover:border-blue-500/30' 
                  : 'bg-white border-slate-100 hover:border-blue-400/30 shadow-sm'
              }`}
            >
              <div className="flex justify-between items-start">
                <div className={`font-medium transition-colors ${isDark ? 'text-slate-300' : 'text-slate-600'}`}>
                  {item.num1} <span className="text-blue-500">{item.operator}</span> {item.num2}
                </div>
                <div className={`text-xs transition-colors ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                  {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
              <div className={`text-xl font-bold mt-1 group-hover:text-blue-500 transition-colors ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}>
                = {item.result}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
