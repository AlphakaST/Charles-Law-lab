import React from 'react';

interface SimulationViewProps {
  temperature: number;
  volume: number;
}

interface GasParticleProps {
  baseAnimationDuration: number;
  initialX: number;
  initialY: number;
}

const GasParticle: React.FC<GasParticleProps> = ({ baseAnimationDuration, initialX, initialY }) => {
    const animationName = React.useMemo(() => `move-${Math.random().toString(36).substr(2, 9)}`, []);
    
    // Vary animation duration between 80% and 120% of the base for a more natural look
    const animationDuration = React.useMemo(
        () => baseAnimationDuration * (Math.random() * 0.4 + 0.8),
        [baseAnimationDuration]
    );

    // Random delay to de-synchronize particle animations
    const animationDelay = React.useMemo(
        () => `-${Math.random() * animationDuration}s`,
        [animationDuration]
    );
    
    // Generate complex keyframes using left/top to simulate bouncing off walls
    const keyframes = React.useMemo(() => {
        let kf = `@keyframes ${animationName} {`;
        const numSteps = 5 + Math.floor(Math.random() * 4); // 5 to 8 steps for more complex paths
        
        // Loop back to the start for a seamless animation
        kf += `0%, 100% { left: ${initialX}%; top: ${initialY}%; }`;

        for (let i = 1; i < numSteps; i++) {
            const stepPercentage = (100 / numSteps) * i;
            // Generate coordinates that span the container, leaving room for particle size (e.g., 95%)
            const x = Math.random() * 95;
            const y = Math.random() * 95;
            kf += `${stepPercentage}% { left: ${x}%; top: ${y}%; }`;
        }
        kf += `}`;
        return kf;
    }, [animationName, initialX, initialY]);

    return (
        <>
            <style>{keyframes}</style>
            <div
                className="absolute w-2 h-2 bg-blue-500 rounded-full opacity-80"
                style={{
                    left: `${initialX}%`,
                    top: `${initialY}%`,
                    animationName,
                    animationDuration: `${animationDuration}s`,
                    animationDelay,
                    animationTimingFunction: 'linear',
                    animationIterationCount: 'infinite',
                }}
            />
        </>
    );
};


export const SimulationView: React.FC<SimulationViewProps> = ({ temperature, volume }) => {
    const particles = React.useMemo(() => {
        const PARTICLE_COUNT = 15;
        const MIN_DISTANCE = 12; // Minimum distance in percentage to avoid initial overlap
        const MAX_ATTEMPTS = 20;
        
        const newParticles: {id: number, x: number, y: number}[] = [];

        const isTooClose = (p1: {x:number, y:number}, p2: {x:number, y:number}, minDist: number) => {
            const dx = p1.x - p2.x;
            const dy = p1.y - p2.y;
            return Math.sqrt(dx * dx + dy * dy) < minDist;
        };

        for (let i = 0; i < PARTICLE_COUNT; i++) {
            let attempts = 0;
            let newPos;
            let positionOK = false;

            while (attempts < MAX_ATTEMPTS && !positionOK) {
                newPos = { x: Math.random() * 95, y: Math.random() * 95 };
                
                if (newParticles.length === 0) {
                    positionOK = true;
                } else {
                    positionOK = !newParticles.some(p => isTooClose(p, newPos!, MIN_DISTANCE));
                }
                attempts++;
            }
            
            if (!newPos) newPos = { x: Math.random() * 95, y: Math.random() * 95 };

            newParticles.push({ id: i, ...newPos });
        }
        return newParticles;
    }, []);
    
    // Faster animation at higher temps
    const baseAnimationDuration = 10 - (temperature / 300) * 8; 

    const maxVolume = 209.9;
    const minVolume = 100;
    const volumePercentage = ((volume - minVolume) / (maxVolume - minVolume)) * 100;
    const pistonHeight = 30 + (70 * volumePercentage / 100);

  return (
    <div className="flex-grow flex flex-col items-center justify-center space-y-4 mb-4">
        <div className="flex justify-around w-full text-center gap-2">
            <div className="bg-slate-100 p-3 rounded-lg w-1/3">
                <p className="text-sm text-slate-500">압력</p>
                <p className="text-lg font-bold text-slate-800">1 atm</p>
                <p className="text-xs text-slate-400">(일정)</p>
            </div>
            <div className="bg-blue-100 p-3 rounded-lg w-1/3">
                <p className="text-sm text-blue-500">온도</p>
                <p className="text-lg font-bold text-blue-800">{temperature.toFixed(0)} °C</p>
            </div>
             <div className="bg-green-100 p-3 rounded-lg w-1/3">
                <p className="text-sm text-green-500">부피</p>
                <p className="text-lg font-bold text-green-800">{volume.toFixed(2)} mL</p>
            </div>
        </div>

      <div className="relative w-48 h-80 bg-slate-200 rounded-t-lg border-4 border-slate-500 border-b-0 mt-4 mx-auto flex items-end">
        {/* Gas Volume Area */}
        <div 
          className="absolute bottom-0 w-full bg-blue-200/50 transition-all duration-500 ease-in-out overflow-hidden"
          style={{ height: `${pistonHeight}%` }}
        >
            <div className="relative w-full h-full">
                {particles.map(p => (
                    <GasParticle 
                        key={p.id} 
                        baseAnimationDuration={baseAnimationDuration}
                        initialX={p.x}
                        initialY={p.y}
                    />
                ))}
            </div>
        </div>
        
        {/* Piston */}
        <div 
          className="absolute w-full h-4 bg-slate-600 transition-all duration-500 ease-in-out"
          style={{ bottom: `${pistonHeight}%` }}
        />
      </div>
       <div className="w-48 h-4 bg-slate-500 rounded-b-lg mx-auto"></div>
    </div>
  );
};