
import React from 'react';
import { PlayIcon } from './icons/PlayIcon';
import { ResetIcon } from './icons/ResetIcon';

interface ControlsProps {
  temperature: number;
  onTemperatureChange: (temp: number) => void;
  onStartSimulation: () => void;
  onReset: () => void;
  isSimulating: boolean;
  maxTemp: number;
  tempStep: number;
}

export const Controls: React.FC<ControlsProps> = ({
  temperature,
  onTemperatureChange,
  onStartSimulation,
  onReset,
  isSimulating,
  maxTemp,
  tempStep,
}) => {
  return (
    <div className="w-full space-y-4 pt-4 border-t border-slate-200">
      <div className="space-y-2">
        <label htmlFor="temperature-slider" className="text-sm font-medium text-slate-700">
          온도 조절 (0°C ~ 300°C)
        </label>
        <div className="flex items-center space-x-4">
          <span className="text-sm text-slate-500">0°C</span>
          <input
            id="temperature-slider"
            type="range"
            min="0"
            max={maxTemp}
            step={tempStep}
            value={temperature}
            onChange={(e) => onTemperatureChange(Number(e.target.value))}
            disabled={isSimulating}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer disabled:cursor-not-allowed"
          />
          <span className="text-sm text-slate-500">{maxTemp}°C</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={onStartSimulation}
          disabled={isSimulating}
          className="flex items-center justify-center px-4 py-2 bg-blue-500 text-white font-semibold rounded-lg shadow-md hover:bg-blue-600 disabled:bg-slate-400 disabled:cursor-not-allowed transition-colors"
        >
          <PlayIcon className="w-5 h-5 mr-2" />
          {isSimulating ? '실행 중...' : '자동 실행'}
        </button>
        <button
          onClick={onReset}
          className="flex items-center justify-center px-4 py-2 bg-slate-500 text-white font-semibold rounded-lg shadow-md hover:bg-slate-600 transition-colors"
        >
          <ResetIcon className="w-5 h-5 mr-2" />
          초기화
        </button>
      </div>
    </div>
  );
};
