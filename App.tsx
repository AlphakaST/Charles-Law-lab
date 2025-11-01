import React, { useState, useEffect, useCallback } from 'react';
import { SimulationView } from './components/SimulationView';
import { Controls } from './components/Controls';
import { DataTable } from './components/DataTable';
import type { ExperimentDataPoint } from './types';

const BASE_VOLUME_ML = 100;
const BASE_TEMP_CELSIUS = 0;
const TEMP_STEP = 20;
const MAX_TEMP = 300;
const SIMULATION_INTERVAL_MS = 600;

const App: React.FC = () => {
  const [temperature, setTemperature] = useState<number>(BASE_TEMP_CELSIUS);
  const [experimentData, setExperimentData] = useState<ExperimentDataPoint[]>([]);
  const [isSimulating, setIsSimulating] = useState<boolean>(false);

  // Absolute temperature is still needed for the calculation based on Charles's Law
  const kelvin = temperature + 273;
  const baseKelvin = BASE_TEMP_CELSIUS + 273;
  const volume = (BASE_VOLUME_ML * kelvin) / baseKelvin;

  const handleTemperatureChange = useCallback((newTemp: number) => {
    if (newTemp >= 0 && newTemp <= MAX_TEMP) {
      setTemperature(newTemp);
    }
  }, []);

  const resetSimulation = useCallback(() => {
    setIsSimulating(false);
    setTemperature(BASE_TEMP_CELSIUS);
    setExperimentData([]);
  }, []);
  
  const startSimulation = useCallback(() => {
    resetSimulation();
    setTimeout(() => {
      setIsSimulating(true);
    }, 100);
  }, [resetSimulation]);


  useEffect(() => {
    const dataExists = experimentData.some(d => d.tempC === temperature);
    if (!dataExists) {
      // Data point no longer includes Kelvin
      const newDataPoint: ExperimentDataPoint = {
        tempC: temperature,
        volume: parseFloat(volume.toFixed(2)),
      };
      setExperimentData(prevData => [...prevData, newDataPoint].sort((a, b) => a.tempC - b.tempC));
    }
  }, [temperature, volume, experimentData]);


  useEffect(() => {
    if (!isSimulating) return;

    const interval = setInterval(() => {
      setTemperature(prevTemp => {
        const newTemp = prevTemp + TEMP_STEP;
        if (newTemp > MAX_TEMP) {
          clearInterval(interval);
          setIsSimulating(false);
          return MAX_TEMP;
        }
        return newTemp;
      });
    }, SIMULATION_INTERVAL_MS);

    return () => clearInterval(interval);
  }, [isSimulating]);


  return (
    <div className="min-h-screen container mx-auto p-4 md:p-8 flex flex-col items-center">
      <header className="w-full max-w-5xl text-center mb-6">
        <h1 className="text-4xl font-bold text-slate-800">샤를 법칙 가상실험</h1>
        <p className="text-slate-600 mt-2">일정한 압력에서 기체의 온도와 부피 관계 알아보기</p>
      </header>
      
      <main className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className={`bg-white p-6 rounded-xl shadow-lg flex flex-col transition-all duration-300 ease-in-out ${isSimulating ? 'ring-2 ring-blue-400' : 'ring-0 ring-transparent'}`}>
          <SimulationView temperature={temperature} volume={volume} />
          <Controls 
            temperature={temperature}
            onTemperatureChange={handleTemperatureChange}
            onStartSimulation={startSimulation}
            onReset={resetSimulation}
            isSimulating={isSimulating}
            maxTemp={MAX_TEMP}
            tempStep={TEMP_STEP}
          />
        </div>
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <DataTable data={experimentData} />
        </div>
      </main>

       <footer className="w-full max-w-5xl text-center mt-8 text-sm text-slate-500">
        <p>&copy; 2024 Charles's Law Virtual Lab. For Educational Purposes.</p>
      </footer>
    </div>
  );
};

export default App;