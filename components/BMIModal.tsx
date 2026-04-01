
import React, { useState } from 'react';
import { X } from 'lucide-react';
import { WeightUnit, BMIStatus } from '../types';

interface BMIModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (weight: number, unit: WeightUnit) => void;
}

const BMIModal: React.FC<BMIModalProps> = ({ isOpen, onClose, onSave }) => {
  const [weight, setWeight] = useState<string>('70.5');
  const [unit, setUnit] = useState<WeightUnit>(WeightUnit.KG);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[100] p-6 animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-md rounded-[32px] p-8 relative">
        <button onClick={onClose} className="absolute top-6 right-6 text-gray-400">
          <X size={24} />
        </button>

        <h2 className="text-2xl font-bold text-gray-800 mb-8">Log Your Weight</h2>

        <div className="flex flex-col items-center">
          <div className="bg-gray-100 p-1 rounded-2xl flex gap-1 mb-12 w-full max-w-[240px]">
            <button
              onClick={() => setUnit(WeightUnit.KG)}
              className={`flex-1 py-3 px-6 rounded-xl text-sm font-bold transition-all ${
                unit === WeightUnit.KG ? 'bg-white text-cyan-500 shadow-sm' : 'text-gray-400'
              }`}
            >
              kg
            </button>
            <button
              onClick={() => setUnit(WeightUnit.LBS)}
              className={`flex-1 py-3 px-6 rounded-xl text-sm font-bold transition-all ${
                unit === WeightUnit.LBS ? 'bg-white text-cyan-500 shadow-sm' : 'text-gray-400'
              }`}
            >
              lbs
            </button>
          </div>

          <div className="relative mb-12 flex items-baseline">
            <input
              type="number"
              value={weight}
              step="0.1"
              onChange={(e) => setWeight(e.target.value)}
              className="text-7xl font-bold text-gray-800 bg-transparent text-center focus:outline-none w-48"
            />
          </div>

          <button
            onClick={() => {
              onSave(parseFloat(weight), unit);
              onClose();
            }}
            className="w-full bg-cyan-500 text-white font-bold py-5 rounded-3xl shadow-[0_8px_20px_rgba(6,182,212,0.3)] hover:bg-cyan-600 transition-colors"
          >
            Log New Weight
          </button>
        </div>
      </div>
    </div>
  );
};

export default BMIModal;
