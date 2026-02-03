
import React, { useState, useEffect } from 'react';
import { apiService } from './services/apiService';
import { CalculationRecord, Operator } from './types';
import { HistoryList } from './components/HistoryList';

const App: React.FC = () => {
  const [display, setDisplay] = useState('0');
  const [previousOperand, setPreviousOperand] = useState<string | null>(null);
  const [operator, setOperator] = useState<Operator | null>(null);
  const [history, setHistory] = useState<CalculationRecord[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Theme state
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('calculator_theme');
    return saved ? saved === 'dark' : true;
  });

  useEffect(() => {
    localStorage.setItem('calculator_theme', isDark ? 'dark' : 'light');
    if (isDark) {
      document.body.style.background = 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)';
    } else {
      document.body.style.background = 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)';
    }
  }, [isDark]);

  // Load history on mount
  useEffect(() => {
    const loadHistory = async () => {
      const data = await apiService.getHistory();
      setHistory(data);
    };
    loadHistory();
  }, []);

  const handleClear = () => {
    setDisplay('0');
    setPreviousOperand(null);
    setOperator(null);
    setError(null);
  };

  const handleNumber = (num: string) => {
    setError(null);
    if (display === '0' || display === 'Error') {
      setDisplay(num);
    } else {
      setDisplay(display + num);
    }
  };

  const handleOperator = (op: Operator) => {
    setError(null);
    if (display === 'Error') return;
    setOperator(op);
    setPreviousOperand(display);
    setDisplay('0');
  };

  const handleCalculate = async () => {
    if (!previousOperand || !operator || display === 'Error') return;

    const num1 = parseFloat(previousOperand);
    const num2 = parseFloat(display);

    if (isNaN(num1) || isNaN(num2)) {
      setError("Input tidak valid");
      return;
    }

    setIsProcessing(true);
    setError(null);

    const response = await apiService.processCalculation({
      num1,
      num2,
      operator
    });

    setIsProcessing(false);

    if (response.success && response.result !== undefined) {
      setDisplay(response.result.toString());
      setPreviousOperand(null);
      setOperator(null);
      const updatedHistory = await apiService.getHistory();
      setHistory(updatedHistory);
    } else {
      setDisplay('Error');
      setError(response.error || 'Terjadi kesalahan');
    }
  };

  const handleClearHistory = async () => {
    await apiService.clearHistory();
    setHistory([]);
  };

  const Button: React.FC<{ 
    label: string; 
    onClick: () => void; 
    className?: string;
    variant?: 'num' | 'op' | 'action' | 'equal';
  }> = ({ label, onClick, className = '', variant = 'num' }) => {
    const darkVariants = {
      num: 'bg-slate-700 hover:bg-slate-600 text-white',
      op: 'bg-blue-600 hover:bg-blue-500 text-white font-bold',
      action: 'bg-slate-600 hover:bg-slate-500 text-white',
      equal: 'bg-emerald-600 hover:bg-emerald-500 text-white font-bold'
    };

    const lightVariants = {
      num: 'bg-slate-200 hover:bg-slate-300 text-slate-800 shadow-sm',
      op: 'bg-blue-100 hover:bg-blue-200 text-blue-700 font-bold border border-blue-200',
      action: 'bg-slate-300 hover:bg-slate-400 text-slate-800',
      equal: 'bg-emerald-500 hover:bg-emerald-600 text-white font-bold shadow-md shadow-emerald-500/20'
    };

    const currentVariants = isDark ? darkVariants : lightVariants;

    return (
      <button
        onClick={onClick}
        disabled={isProcessing}
        className={`h-16 rounded-xl text-lg font-medium transition-all active:scale-95 flex items-center justify-center disabled:opacity-50 ${currentVariants[variant]} ${className}`}
      >
        {label}
      </button>
    );
  };

  return (
    <div className={`max-w-6xl mx-auto px-4 py-8 md:py-16 transition-colors duration-300 ${isDark ? 'dark' : ''}`}>
      <header className="flex flex-col items-center mb-10 relative">
        <button 
          onClick={() => setIsDark(!isDark)}
          className={`absolute right-0 top-0 p-3 rounded-full transition-all ${isDark ? 'bg-slate-800 text-yellow-400 hover:bg-slate-700' : 'bg-white text-indigo-600 shadow-lg hover:bg-slate-50'}`}
          title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          {isDark ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707M16.243 17.657l.707.707M7.757 7.757l.707-.707M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
          )}
        </button>

        <h1 className={`text-4xl font-extrabold mb-2 tracking-tight transition-colors ${isDark ? 'text-white' : 'text-slate-900'}`}>
          Kalkulator Modern
        </h1>
        <p className={`transition-colors ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
          Arsitektur Full-Stack (Simulasi) • Frontend • Backend • Database
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Calculator Main Section */}
        <div className="lg:col-span-5 xl:col-span-4">
          <div className={`rounded-3xl p-6 shadow-2xl transition-all duration-300 border ${isDark ? 'bg-slate-800 border-slate-700 shadow-slate-950/50' : 'bg-white border-slate-200 shadow-slate-200/50'}`}>
            {/* Display Area */}
            <div className={`mb-6 rounded-2xl p-6 flex flex-col items-end justify-center min-h-[120px] overflow-hidden border shadow-inner transition-colors ${isDark ? 'bg-slate-900 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
              <div className={`text-sm font-medium h-6 truncate max-w-full transition-colors ${isDark ? 'text-slate-500' : 'text-slate-400'}`}>
                {previousOperand} {operator}
              </div>
              <div className={`text-4xl font-bold transition-all truncate max-w-full ${error ? 'text-red-400' : (isDark ? 'text-white' : 'text-slate-900')}`}>
                {isProcessing ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-6 w-6 text-blue-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  </span>
                ) : display}
              </div>
              {error && <div className="text-xs text-red-500 mt-2 font-medium">{error}</div>}
            </div>

            {/* Buttons Grid */}
            <div className="grid grid-cols-4 gap-3">
              <Button label="C" onClick={handleClear} variant="action" />
              <Button label="÷" onClick={() => handleOperator(Operator.DIVIDE)} variant="op" />
              <Button label="×" onClick={() => handleOperator(Operator.MULTIPLY)} variant="op" />
              <Button label="DEL" onClick={() => setDisplay(display.length > 1 ? display.slice(0, -1) : '0')} variant="action" />

              <Button label="7" onClick={() => handleNumber('7')} />
              <Button label="8" onClick={() => handleNumber('8')} />
              <Button label="9" onClick={() => handleNumber('9')} />
              <Button label="-" onClick={() => handleOperator(Operator.SUBTRACT)} variant="op" />

              <Button label="4" onClick={() => handleNumber('4')} />
              <Button label="5" onClick={() => handleNumber('5')} />
              <Button label="6" onClick={() => handleNumber('6')} />
              <Button label="+" onClick={() => handleOperator(Operator.ADD)} variant="op" />

              <Button label="1" onClick={() => handleNumber('1')} />
              <Button label="2" onClick={() => handleNumber('2')} />
              <Button label="3" onClick={() => handleNumber('3')} />
              <Button label="=" onClick={handleCalculate} variant="equal" className="row-span-2 h-auto" />

              <Button label="0" onClick={() => handleNumber('0')} className="col-span-2" />
              <Button label="." onClick={() => !display.includes('.') && handleNumber('.')} />
            </div>
          </div>
          

        </div>

        {/* History Section */}
        <div className="lg:col-span-7 xl:col-span-8 h-[550px]">
          <HistoryList history={history} onClear={handleClearHistory} isDark={isDark} />
        </div>
      </div>
    </div>
  );
};


export default App;
