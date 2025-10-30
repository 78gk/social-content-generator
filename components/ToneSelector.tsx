
import React from 'react';
import type { Tone } from '../types';

interface ToneSelectorProps {
  selectedTone: Tone;
  onSelectTone: (tone: Tone) => void;
}

const tones: Tone[] = ['Professional', 'Witty', 'Urgent'];

const ToneSelector: React.FC<ToneSelectorProps> = ({ selectedTone, onSelectTone }) => {
  return (
    <div className="flex space-x-2 sm:space-x-4">
      {tones.map((tone) => (
        <button
          key={tone}
          onClick={() => onSelectTone(tone)}
          className={`flex-1 sm:flex-initial sm:px-6 py-2 text-sm font-semibold rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-brand-purple ${
            selectedTone === tone
              ? 'bg-brand-blue text-white shadow-md'
              : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
          }`}
        >
          {tone}
        </button>
      ))}
    </div>
  );
};

export default ToneSelector;
