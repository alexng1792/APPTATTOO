import React, { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'
import { Check } from 'lucide-react'

const sizeOptions = [
  { id: 'diminuto', label: 'Diminuto', range: '1–5 cm', image: '/references/diminuto.jpg' },
  { id: 'pequeno', label: 'Pequeño', range: '4–10 cm', image: '/references/pequeño.jpg' },
  { id: 'mediano', label: 'Mediano', range: '10–15 cm', image: '/references/mediano.png' },
  { id: 'grande', label: 'Grande', range: '15–20 cm', image: '/references/grande.jpg' },
  {id: 'muy-grande', label: 'Muy grande', range: '20–35 cm+', image: '/references/muy grande.jpg' },
  { id: 'no-se', label: 'Aún no lo sé', range: 'Te ayudaremos a definirlo', image: '/references/elige_tamano.jpg' },
]

export function SizeStep({ onNext }) {
  const [selectedSize, setSelectedSize] = useState(null)

  const currentOption = sizeOptions.find(opt => opt.id === selectedSize)
  const currentImage = currentOption?.image || '/references/elige_tamano.jpg'

  return (
    <div className="flex flex-col h-full animate-in fade-in duration-500">
      <div className="flex-1 px-6 py-5 flex flex-col gap-6">
        
        {/* Header Compacto */}
        <div className="flex flex-col gap-1 text-center items-center">
          <h2 className="text-[36px] leading-[1.1] font-bold tracking-tight text-text-primary">Elige el tamaño</h2>
          <p className="text-text-secondary text-[13px]">Selecciona el tamaño sugerido para tu tatuaje.</p>
        </div>

        {/* Visual Reference (Silueta con Glow como en el boceto) */}
        <div className="relative flex-1 min-h-[220px] bg-[#030303] rounded-3xl overflow-hidden border border-card-border/30 shadow-inner group">
          <img 
            key={currentImage}
            src={currentImage} 
            alt="Referencia de tamaño"
            className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-screen transition-opacity duration-700" 
            onError={(e) => {
              // Fallback si no existe la imagen específica
              e.currentTarget.src = '/references/hombre.png';
            }}
          />
          

          {/* Viñetas suaves */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-transparent to-transparent opacity-90 pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,#030303_100%)] opacity-40 pointer-events-none" />
        </div>

        {/* Grid de Opciones Premium */}
        <div className="grid grid-cols-2 gap-3 pb-2">
          {sizeOptions.map((option) => {
            const isActive = selectedSize === option.id
            return (
              <button
                key={option.id}
                onClick={() => setSelectedSize(option.id)}
                className={cn(
                  "relative flex flex-col items-center justify-center p-4 rounded-[24px] border transition-all duration-300 group overflow-hidden",
                  isActive 
                    ? "bg-accent/5 border-accent shadow-[0_0_20px_-5px_rgba(207,255,4,0.3)] ring-1 ring-accent/30" 
                    : "bg-[#0a0a0a] border-card-border/50 hover:border-card-border/80 hover:bg-[#111]"
                )}
              >
                {/* Checkmark indicator */}
                {isActive && (
                  <div className="absolute top-3 right-3 w-5 h-5 rounded-full bg-accent flex items-center justify-center animate-in zoom-in duration-300">
                    <Check className="w-3 h-3 text-black stroke-[3px]" />
                  </div>
                )}

                <span className={cn(
                  "text-[15px] font-bold tracking-tight transition-colors duration-300",
                  isActive ? "text-accent" : "text-text-primary"
                )}>
                  {option.label}
                </span>
                <span className="text-[11px] text-text-secondary font-medium tracking-wide mt-1">
                  {option.range}
                </span>

                {/* Sutil glow de fondo al estar activo */}
                {isActive && (
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,theme(colors.accent.DEFAULT)_0%,transparent_70%)] opacity-10 pointer-events-none"></div>
                )}
              </button>
            )
          })}
        </div>
      </div>

      <div className="px-6 pb-6 mt-auto">
        <Button 
          className="w-full h-12 rounded-full text-[14px] font-bold shadow-[0_0_15px_-5px_rgba(207,255,4,0.4)] hover:shadow-[0_0_20px_0_rgba(207,255,4,0.5)]" 
          onClick={() => onNext({ size: selectedSize })}
          disabled={!selectedSize}
        >
          Continuar
        </Button>
      </div>
    </div>
  )
}
