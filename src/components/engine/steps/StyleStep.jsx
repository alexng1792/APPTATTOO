import React, { useState, useRef } from 'react'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'

const tattooStyles = [
  { id: 'japanese', name: 'Japonés', image: '/styles/japanese.png' },
  { id: 'geometric', name: 'Geométrico', image: '/styles/geometric.png' },
  { id: 'realistic', name: 'Realista', image: '/styles/realistic.png' },
  { id: 'blackwork', name: 'Blackwork', image: '/styles/blackwork.png' },
  { id: 'fineline', name: 'Fineline', image: '/styles/fineline.png' },
  { id: 'ornamental', name: 'Ornamental', image: '/styles/ornamental.png' },
  { id: 'lettering', name: 'Lettering', image: '/styles/lettering.png' },
  { id: 'minimalist', name: 'Minimalista', image: '/styles/minimalist.png' },
]

export function StyleStep({ onNext }) {
  const [selectedStyle, setSelectedStyle] = useState(null)
  const scrollContainerRef = useRef(null)

  const handleSelect = (id, e) => {
    setSelectedStyle(id)
    // Centrar automáticamente la tarjeta seleccionada en el contenedor visble
    e.currentTarget.scrollIntoView({
      behavior: 'smooth',
      inline: 'center',
      block: 'nearest'
    })
  }

  return (
    <div className="flex flex-col h-full animate-in fade-in duration-500">
      <div className="flex-1 px-0 flex flex-col pt-5">
        
        {/* Header Compacto - con márgenes ajustados para robar menos espacio vertical */}
        <div className="px-6 flex flex-col gap-1 text-center items-center mb-4">
          <h2 className="text-[36px] leading-[1.1] font-bold tracking-tight text-text-primary">Selecciona el estilo</h2>
          <p className="text-text-secondary text-[13px] max-w-[280px]">Elige la estética que mejor represente tu idea.</p>
          
          {/* Swipe Hint */}
          <div className="flex items-center gap-2 mt-2 px-3 py-1 rounded-full bg-white/5 border border-white/10">
            <span className="text-[10px] uppercase tracking-wider text-text-secondary font-medium">Desliza para ver más</span>
            <div className="flex gap-0.5 animate-pulse">
              <span className="w-1 h-1 rounded-full bg-accent/60"></span>
              <span className="w-1 h-1 rounded-full bg-accent/80"></span>
              <span className="w-1 h-1 rounded-full bg-accent"></span>
            </div>
          </div>
        </div>

        {/* Carrusel Horizontal de Estilos Premium */}
        <div className="flex-1 relative w-full flex flex-col justify-center bg-gradient-to-b from-transparent via-[#030303] to-transparent">
          <div 
            ref={scrollContainerRef}
            className="flex gap-5 overflow-x-auto snap-x snap-mandatory scrollbar-hide px-6 py-8 w-full items-center"
          >
            {tattooStyles.map((style) => {
              const isActive = selectedStyle === style.id;
              return (
                <button
                  key={style.id}
                  onClick={(e) => handleSelect(style.id, e)}
                  className={cn(
                    "relative flex-shrink-0 w-[220px] h-[320px] rounded-3xl overflow-hidden snap-center group transition-all duration-500 ease-out text-left",
                    isActive 
                      ? "ring-2 ring-accent scale-105 shadow-[0_0_40px_-10px_rgba(207,255,4,0.4)] z-20" 
                      : "ring-1 ring-white/10 scale-95 opacity-50 hover:opacity-100 hover:ring-white/20 z-10"
                  )}
                >
                  <img 
                    src={style.image} 
                    alt={style.name} 
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    onError={(e) => { e.currentTarget.style.display = 'none'; }}
                  />
                  
                  {/* Gradiente oscuro inferior (muy sofisticado para resaltar texto) */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90 transition-opacity duration-300"></div>
                     
                  {/* Glow interno y overlay premium al estar activo */}
                  <div className={cn(
                    "absolute inset-0 transition-opacity duration-500",
                    isActive ? "bg-accent/10 mix-blend-screen shadow-inner shadow-accent/20" : "opacity-0"
                  )}></div>

                  {/* Contenido Texto */}
                  <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col items-center justify-end text-center transition-transform duration-500 transform">
                    <span className={cn(
                      "font-extrabold text-[18px] tracking-wide mb-2 transition-colors duration-300",
                      isActive ? "text-accent drop-shadow-[0_0_8px_rgba(207,255,4,0.8)]" : "text-text-primary"
                    )}>
                      {style.name}
                    </span>
                    
                    {/* Indicador lineal sutil en vez de un checkmark genérico */}
                    <div className={cn(
                      "h-1 rounded-full transition-all duration-500 ease-out",
                      isActive ? "bg-accent w-12 shadow-[0_0_10px_2px_rgba(207,255,4,0.6)]" : "bg-white/20 w-4"
                    )}></div>
                  </div>
                </button>
              )
            })}
          </div>
          {/* Sombras laterales para integración sin cortes bruscos */}
          <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-background-primary to-transparent pointer-events-none z-30"></div>
          <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-background-primary to-transparent pointer-events-none z-30"></div>
        </div>
      </div>

      <div className="px-6 pb-6 mt-auto bg-gradient-to-t from-background-primary via-background-primary to-transparent pt-4">
        <Button 
          className="w-full h-12 rounded-full text-[14px] font-bold shadow-[0_0_15px_-5px_rgba(207,255,4,0.4)] hover:shadow-[0_0_20px_0_rgba(207,255,4,0.5)]" 
          onClick={() => onNext({ style: selectedStyle })}
          disabled={!selectedStyle}
        >
          Continuar
        </Button>
      </div>
    </div>
  )
}
