import React, { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'

const bodyParts = {
  hombre: [
    { id: 'antebrazos', label: 'Antebrazos' },
    { id: 'brazos', label: 'Brazos' },
    { id: 'cuello', label: 'Cuello' },
    { id: 'espalda', label: 'Espalda' },
    { id: 'hombros', label: 'Hombros' },
    { id: 'manos', label: 'Manos' },
    { id: 'pecho', label: 'Pecho' },
    { id: 'piernas', label: 'Piernas' },
  ],
  mujer: [
    { id: 'antebrazos', label: 'Antebrazos' },
    { id: 'brazos', label: 'Brazos' },
    { id: 'cuello', label: 'Cuello' },
    { id: 'espalda', label: 'Espalda' },
    { id: 'hombros', label: 'Hombros' },
    { id: 'manos', label: 'Manos' },
    { id: 'pecho', label: 'Pecho' },
    { id: 'piernas', label: 'Piernas' },
    { id: 'gemelos', label: 'Gemelos' },
  ]
}

function SilhouetteDisplay({ gender, selectedPart }) {
  const parts = bodyParts[gender]
  
  return (
    <div className="relative w-full h-[320px] bg-[#030303] rounded-2xl flex items-center justify-center border border-card-border/30 overflow-hidden shadow-inner">
      {/* Imagen Base */}
      <img 
        src={`/references/${gender}.png`} 
        alt={`Silueta ${gender}`}
        className="absolute inset-0 w-full h-full object-contain p-2 opacity-80 mix-blend-screen transition-opacity duration-700" 
      />
      
      {/* Imagen de Zona Seleccionada (Overlay con Cross-fade) */}
      {selectedPart && (
        <img 
          key={`${gender}_${selectedPart}`} // Fuerza el re-render al cambiar para evitar artifacts extraños
          src={`/references/${gender}_${selectedPart}.png`} 
          alt={`Zona ${selectedPart}`}
          className="absolute inset-0 w-full h-full object-contain p-2 mix-blend-lighten transition-all duration-700 ease-in-out z-10" 
          onError={(e) => {
            // Fallback silencioso si no existe el PNG: se oculta para dejar la imagen base visible
            e.currentTarget.style.display = 'none';
          }}
        />
      )}

      {/* Viñeta sutil para enmarcar la figura */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_50%,#030303_100%)] pointer-events-none z-20" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-transparent to-transparent opacity-80 pointer-events-none z-20" />


    </div>
  )
}

export function PlacementStep({ onNext }) {
  const [gender, setGender] = useState('hombre')
  const [selectedPart, setSelectedPart] = useState(null)

  const parts = bodyParts[gender]

  return (
    <div className="flex flex-col h-full animate-in fade-in duration-500">
      <div className="flex-1 px-6 py-5 flex flex-col gap-5">
        
        {/* Header Compacto */}
        <div className="flex flex-col gap-1 text-center items-center">
          <h2 className="text-[36px] leading-[1.1] font-bold tracking-tight text-text-primary">Elige la zona</h2>
          <p className="text-text-secondary text-[13px]">Selecciona la anatomía para tu diseño.</p>
        </div>

        {/* Segmented Control Premium */}
        <div className="flex p-1 bg-[#111111] rounded-full border border-card-border/40 shadow-inner w-[240px] mx-auto relative">
          <div 
            className="absolute top-1 bottom-1 w-[calc(50%-4px)] bg-[#222222] rounded-full shadow-md transition-all duration-300 ease-in-out border border-white/5"
            style={{ transform: gender === 'hombre' ? 'translateX(0)' : 'translateX(100%)' }}
          />
          <button
            onClick={() => { setGender('hombre'); setSelectedPart(null); }}
            className={cn(
              "flex-1 py-2 text-[13px] font-bold rounded-full relative z-10 transition-colors duration-300",
              gender === 'hombre' ? "text-white" : "text-text-secondary hover:text-white/80"
            )}
          >
            Hombre
          </button>
          <button
            onClick={() => { setGender('mujer'); setSelectedPart(null); }}
            className={cn(
              "flex-1 py-2 text-[13px] font-bold rounded-full relative z-10 transition-colors duration-300",
              gender === 'mujer' ? "text-white" : "text-text-secondary hover:text-white/80"
            )}
          >
            Mujer
          </button>
        </div>

        {/* Silhouette Visualization */}
        <SilhouetteDisplay gender={gender} selectedPart={selectedPart} />

        {/* Chips en Grid Balanceado */}
        <div className="flex-1 flex flex-col justify-end">
          <div className="grid grid-cols-4 gap-2">
            {parts.map((part) => (
              <button
                key={part.id}
                onClick={() => setSelectedPart(part.id)}
                className={cn(
                  "py-2 px-1 text-center rounded-full border text-[12px] font-semibold transition-all duration-300",
                  selectedPart === part.id
                    ? "bg-accent/15 border-accent text-accent shadow-[0_0_12px_-2px_rgba(207,255,4,0.4)]"
                    : "bg-[#0a0a0a] border-card-border/50 text-text-secondary hover:border-text-secondary/60 hover:text-text-primary"
                )}
              >
                {part.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="px-6 pb-6 mt-auto">
        <Button 
          className="w-full h-12 rounded-full text-[14px] font-bold shadow-[0_0_15px_-5px_rgba(207,255,4,0.4)] hover:shadow-[0_0_20px_0_rgba(207,255,4,0.5)]" 
          onClick={() => onNext({ gender, placement: selectedPart })}
          disabled={!selectedPart}
        >
          Continuar
        </Button>
      </div>
    </div>
  )
}
