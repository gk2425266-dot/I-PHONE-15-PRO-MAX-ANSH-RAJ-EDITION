
import React, { useState } from 'react';

interface CalculatorAppProps {
  onClose: () => void;
}

const CalculatorApp: React.FC<CalculatorAppProps> = ({ onClose }) => {
  const [display, setDisplay] = useState('0');
  
  const handleTap = (val: string) => {
    if (val === 'AC') {
      setDisplay('0');
    } else if (display === '0') {
      setDisplay(val);
    } else {
      setDisplay(prev => prev + val);
    }
  };

  const calculate = () => {
    try {
      // Basic eval for demo purposes
      // eslint-disable-next-line no-eval
      const result = eval(display.replace('×', '*').replace('÷', '/'));
      setDisplay(String(result));
    } catch {
      setDisplay('Error');
    }
  };

  const buttons = [
    ['AC', '+/-', '%', '÷'],
    ['7', '8', '9', '×'],
    ['4', '5', '6', '-'],
    ['1', '2', '3', '+'],
    ['0', '.', '=']
  ];

  return (
    <div className="w-full h-full bg-black animate-ios-zoom flex flex-col p-6 pb-12">
      <div className="flex-1 flex flex-col justify-end items-end py-8">
        <span className="text-white text-7xl font-light tracking-tighter transition-all duration-150 truncate w-full text-right">
          {display}
        </span>
      </div>

      <div className="grid grid-cols-4 gap-3">
        {buttons.flat().map((btn) => (
          <button 
            key={btn}
            onClick={() => btn === '=' ? calculate() : handleTap(btn)}
            className={`
              aspect-square rounded-full flex items-center justify-center text-3xl font-medium transition-all active:brightness-125
              ${['÷', '×', '-', '+', '='].includes(btn) ? 'bg-orange-500 text-white' : 
                ['AC', '+/-', '%'].includes(btn) ? 'bg-zinc-400 text-black' : 'bg-zinc-800 text-white'}
              ${btn === '0' ? 'col-span-2 aspect-auto px-8 justify-start' : ''}
            `}
          >
            {btn}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CalculatorApp;
