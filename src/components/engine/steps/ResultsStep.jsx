import React, { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'

// Mock de 4 tatuajes hiperrealistas impactantes
const mockResults = [
  { id: '1', url: '/styles/japanese.png' },
  { id: '2', url: '/styles/geometric.png' },
  { id: '3', url: 'https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?w=600&q=80' },
  { id: '4', url: 'https://images.unsplash.com/photo-1597852075234-fd721ac361d3?w=600&q=80' },
]

export function ResultsStep({ onNext }) {
  const [selectedResult, setSelectedResult] = useState(null)

  return (
    <div className="flex flex-col h-full animate-in fade-in duration-700">
      <div className="flex-1 px-5 flex flex-col pt-5 gap-6">
        
        <div className="flex flex-col gap-1 text-center items-center">
          <h2 className="text-[36px] leading-[1.1] font-bold tracking-tight text-white drop-shadow-md">Tus Diseños</h2>
          <p className="text-text-secondary text-[13px]">Selecciona el concepto que más resuene contigo.</p>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center w-full z-10 relative">
          
          {/* Luz de fondo ambiental */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-accent/5 rounded-full blur-[60px] pointer-events-none -z-10"></div>

          {/* Grid 2x2 para resultados cerradas y equilibradas */}
          <div className="grid grid-cols-2 gap-3 w-full max-w-[340px] mx-auto pb-4">
            {mockResults.map((result) => {
              const isActive = selectedResult === result.id
              return (
                <button
                  key={result.id}
                  onClick={() => setSelectedResult(result.id)}
                  className={cn(
                    "relative aspect-square rounded-[24px] overflow-hidden group transition-all duration-300 transform",
                    isActive 
                      ? "ring-2 ring-accent ring-offset-2 ring-offset-[#030303] scale-100 shadow-[0_0_30px_-5px_rgba(207,255,4,0.4)] z-20" 
                      : "ring-1 ring-card-border/50 opacity-70 hover:opacity-100 hover:ring-card-border hover:scale-[1.02] z-10"
                  )}
                >
                  <img src={result.url} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Diseño generado" />
                  
                  {/* Overlays oscuros para el inactivo que se aclara con hover */}
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-500"></div>
                  
                  {/* Tinte lime screen en activo */}
                  <div className={cn(
                    "absolute inset-0 bg-accent/20 mix-blend-overlay transition-opacity duration-300",
                    isActive ? "opacity-100" : "opacity-0"
                  )}></div>

                  {isActive && (
                    <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-accent shadow-[0_0_15px_rgba(207,255,4,0.7)] flex items-center justify-center animate-in zoom-in duration-300">
                       <svg className="w-3 h-3 text-black" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                         <path d="M11.6667 3.5L5.25001 9.91667L2.33334 7"></path>
                       </svg>
                    </div>
                  )}
                </button>
              )
            })}
          </div>
        </div>

      </div>

      <div className="px-6 pb-6 mt-auto relative z-20">
        <Button 
          className="w-full h-12 rounded-full text-[14px] font-bold shadow-[0_0_15px_-5px_rgba(207,255,4,0.4)] hover:shadow-[0_0_20px_0_rgba(207,255,4,0.5)] flex items-center justify-center gap-2" 
          onClick={() => onNext({ id: selectedResult, url: mockResults.find(r => r.id === selectedResult)?.url })}
          disabled={!selectedResult}
        >
          Ver Detalle Final
          {selectedResult && <svg className="w-4 h-4 ml-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>}
        </Button>
      </div>
    </div>
  )
}
