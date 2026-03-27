import React, { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

const phrases = [
  "Analizando concepto inicial...",
  "Mapeando anatomía y curvatura...",
  "Aplicando estética de estilo...",
  "Calculando paleta de contrastes...",
  "Generando diseños en alta resolución...",
  "Finalizando detalles biomecánicos...",
  "Sintetizando obra..."
]

export function LoadingStep({ onNext }) {
  const [phaseIndex, setPhaseIndex] = useState(0)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    // Acelerar la simulación (4 segundos total) para ux fluido
    const totalTime = 4000;
    const intervalTime = 40; 
    const intervalsCount = totalTime / intervalTime;
    let currentInterval = 0;

    const timer = setInterval(() => {
      currentInterval++;
      const currentProgress = Math.min((currentInterval / intervalsCount) * 100, 100);
      setProgress(currentProgress);

      // Mapear el progreso al índice de la frase correspondiente
      const mappedPhase = Math.min(
        Math.floor((currentProgress / 100) * phrases.length),
        phrases.length - 1
      );
      setPhaseIndex(mappedPhase);

      if (currentProgress === 100) {
        clearInterval(timer);
        setTimeout(() => {
          onNext();
        }, 300); // Pequeña pausa al llegar a 100%
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onNext]);

  return (
    <div className="flex flex-col h-full items-center justify-center animate-in fade-in zoom-in-95 duration-1000 px-6 py-10 overflow-hidden relative">
      
      {/* Background radial effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[80px] pointer-events-none"></div>

      <div className="relative w-48 h-48 flex items-center justify-center mb-12 shrink-0">
        {/* Anillos rotatorios sci-fi premium */}
        <div className="absolute inset-0 border-t-[2px] border-r-[2px] border-accent/20 rounded-full animate-[spin_4s_linear_infinite]"></div>
        <div className="absolute inset-2 border-b-[2px] border-l-[2px] border-accent/40 rounded-full animate-[spin_3s_linear_infinite_reverse]"></div>
        <div className="absolute inset-6 border-[3px] border-[#0a0a0a] rounded-full shadow-[0_0_30px_rgba(207,255,4,0.15)] ring-1 ring-accent/60"></div>
        
        {/* Foco central de energía */}
        <div className="w-16 h-16 bg-[radial-gradient(circle_at_center,theme(colors.accent.DEFAULT)_0%,transparent_70%)] rounded-full animate-pulse opacity-80 mix-blend-screen blur-[2px]"></div>
        
        <div className="absolute w-2 h-2 bg-white rounded-full shadow-[0_0_15px_4px_theme(colors.accent.DEFAULT)] z-10"></div>
        
        {/* Rayo escaner */}
        <div className="absolute inset-auto w-[120%] h-[1px] bg-accent/80 blur-[0.5px] rotate-45 pointer-events-none animate-[ping_2s_ease-out_infinite]"></div>
        
        {/* Progress Number Exterior */}
        <div className="absolute -bottom-12 flex flex-col items-center">
           <span className="text-accent text-[28px] font-black tracking-tighter drop-shadow-[0_0_8px_rgba(207,255,4,0.6)]">
             {Math.round(progress)}%
           </span>
        </div>
      </div>

      <div className="flex flex-col text-center gap-3 w-full max-w-[280px] mt-8">
        <h2 className="text-[18px] font-bold tracking-wide text-white drop-shadow-md animate-pulse">
          Procesando...
        </h2>
        <div className="h-6 relative overflow-hidden flex items-center justify-center w-full">
           <p 
             key={phaseIndex} 
             className="text-text-secondary text-[11px] uppercase tracking-widest font-semibold absolute animate-in slide-in-from-bottom-4 fade-in duration-300"
           >
             {phrases[phaseIndex]}
           </p>
        </div>
      </div>
      
      {/* Barra de progreso inferior pegada al fondo de la pantalla */}
      <div className="absolute bottom-0 left-0 h-1.5 bg-accent/10 w-full overflow-hidden">
         <div 
           className="h-full bg-accent relative overflow-hidden transition-all duration-75 ease-out shadow-[0_0_15px_rgba(207,255,4,0.6)]"
           style={{ width: `${progress}%` }}
         >
           {/* Shimmer effect simulado con un translate continuo */}
           <div className="absolute top-0 bottom-0 left-0 w-24 bg-gradient-to-r from-transparent via-white/40 to-transparent -skew-x-12 animate-[pulse_1s_infinite]"></div>
         </div>
      </div>

    </div>
  )
}
