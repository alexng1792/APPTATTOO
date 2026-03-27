import React, { useState } from 'react'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'
import { Check } from 'lucide-react'

const colorPalette = [
  { id: 'black', name: 'Negro Absoluto', value: '#111111', isDark: true },
  { id: 'white', name: 'Blanco Tinta', value: '#F5F5F5', isDark: false },
  { id: 'yellow', name: 'Amarillo', value: '#FBBF24', isDark: false },
  { id: 'orange', name: 'Naranja', value: '#F97316', isDark: false },
  { id: 'red', name: 'Rojo Carmesí', value: '#EF4444', isDark: false },
  { id: 'pink', name: 'Rosa Neón', value: '#EC4899', isDark: false },
  { id: 'green', name: 'Verde Oscuro', value: '#059669', isDark: true },
  { id: 'blue', name: 'Azul Claro', value: '#3B82F6', isDark: true },
  { id: 'darkblue', name: 'Azul Marino', value: '#1E3A8A', isDark: true },
  { id: 'purple', name: 'Morado', value: '#8B5CF6', isDark: true },
  { id: 'brown', name: 'Marrón Tierra', value: '#78350F', isDark: true },
];

export function ColorStep({ onNext }) {
  const [selectedColors, setSelectedColors] = useState([])
  
  const [customColor, setCustomColor] = useState('#ff0033')
  const [isCustomSelected, setIsCustomSelected] = useState(false)

  const handleSelectPreset = (colorId) => {
    // Si es negro, podemos manejarlo especial o simplemente añadirlo
    setSelectedColors(prev => {
      if (prev.includes(colorId)) {
        return prev.filter(id => id !== colorId)
      } else {
        return [...prev, colorId]
      }
    })
    setIsCustomSelected(false)
  }

  const handleSelectCustom = (e) => {
    if (e?.target?.value) setCustomColor(e.target.value)
    setIsCustomSelected(prev => !prev)
  }

  const handleSelectBlackOnly = () => {
    setSelectedColors(['black'])
    setIsCustomSelected(false)
  }

  // Separar negro de los demás
  const blackColor = colorPalette.find(c => c.id === 'black')
  const otherColors = colorPalette.filter(c => c.id !== 'black')

  return (
    <div className="flex flex-col h-full animate-in fade-in duration-500">
      <div className="flex-1 px-6 flex flex-col pt-5 gap-6">
        
        {/* Header Compacto */}
        <div className="flex flex-col gap-1 text-center items-center">
          <h2 className="text-[36px] leading-[1.1] font-bold tracking-tight text-text-primary">Elige los colores</h2>
          <p className="text-text-secondary text-[13px]">Selecciona uno o varios colores para tu diseño.</p>
        </div>

        {/* Paleta Visual Premium */}
        <div className="flex-1 flex flex-col justify-center items-center gap-6 w-full h-full relative">
          
          {/* Opción Sólo Negro Destacada */}
          <div className="w-full max-w-[280px] mx-auto mb-2">
            <button
              onClick={handleSelectBlackOnly}
              className={cn(
                "w-full flex items-center justify-between p-4 rounded-[24px] border transition-all duration-300 group overflow-hidden bg-[#0a0a0a]",
                selectedColors.length === 1 && selectedColors[0] === 'black'
                  ? "border-accent shadow-[0_0_25px_-5px_rgba(207,255,4,0.3)] bg-accent/5 ring-1 ring-accent/30" 
                  : "border-card-border/50 hover:border-card-border hover:bg-[#111]"
              )}
            >
              <div className="flex items-center gap-4">
                <div 
                  className="w-10 h-10 rounded-full border border-white/20 shadow-inner"
                  style={{ backgroundColor: blackColor.value }}
                />
                <div className="flex flex-col items-start">
                  <span className={cn(
                    "text-[15px] font-bold transition-colors duration-300",
                    selectedColors.length === 1 && selectedColors[0] === 'black' ? "text-accent" : "text-text-primary"
                  )}>
                    Sólo Negro
                  </span>
                  <span className="text-[11px] text-text-secondary">Clásico y atemporal</span>
                </div>
              </div>
              <div className={cn(
                "w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300 shrink-0",
                selectedColors.length === 1 && selectedColors[0] === 'black' ? "bg-accent shadow-[0_0_15px_rgba(207,255,4,0.5)] scale-100" : "bg-white/5 border border-white/10 scale-90"
              )}>
                {(selectedColors.length === 1 && selectedColors[0] === 'black') && <Check className="w-3.5 h-3.5 text-black stroke-[3px]" />}
              </div>
            </button>
          </div>

          <div className="flex items-center gap-4 w-full max-w-[280px]">
            <div className="h-[1px] flex-1 bg-white/5"></div>
            <span className="text-[10px] uppercase tracking-[0.2em] text-text-secondary/50 font-bold">Otras Tintas</span>
            <div className="h-[1px] flex-1 bg-white/5"></div>
          </div>

          {/* Swatches Grid para otros colores */}
          <div className="grid grid-cols-5 gap-x-3 gap-y-7 w-full max-w-[280px] mx-auto z-10">
            {otherColors.map((color) => {
              const isActive = selectedColors.includes(color.id)
              return (
                <div key={color.id} className="flex flex-col items-center relative">
                  <button
                    onClick={() => handleSelectPreset(color.id)}
                    className={cn(
                      "w-[44px] h-[44px] rounded-full relative transition-all duration-300 group outline-none shrink-0",
                      isActive 
                        ? "scale-110 border-[3px] border-[#030303] ring-2 ring-accent shadow-[0_0_20px_-2px_rgba(207,255,4,0.5)] z-20" 
                        : "border border-white/10 hover:scale-110 hover:shadow-[0_0_15px_rgba(255,255,255,0.1)] z-10"
                    )}
                    style={{ backgroundColor: color.value }}
                  >
                    {isActive && (
                      <div className="absolute inset-0 flex items-center justify-center animate-in zoom-in duration-300">
                        <svg className={cn("w-5 h-5", color.isDark ? "text-white" : "text-black drop-shadow-md")} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                      </div>
                    )}
                  </button>
                  
                  {/* Rótulo elegante que se muestra solo en hover / active */}
                  <div className={cn(
                    "absolute -bottom-[22px] w-[160%] text-center left-1/2 -translate-x-1/2 pointer-events-none transition-all duration-300",
                    isActive ? "opacity-100 transform translate-y-0" : "opacity-0 transform -translate-y-1"
                  )}>
                    <span className="text-[10px] font-bold text-accent uppercase tracking-widest drop-shadow-[0_0_5px_rgba(207,255,4,0.6)]">
                      {color.name}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>

          <div className="w-full max-w-[160px] h-[1px] bg-gradient-to-r from-transparent via-card-border/70 to-transparent"></div>

          {/* Opción Premium Custom */}
          <button 
            onClick={(e) => {
              if (e.target.tagName !== 'INPUT') handleSelectCustom()
            }}
            className={cn(
              "w-full max-w-[280px] mx-auto flex items-center gap-4 py-2 px-3 rounded-[24px] border transition-all duration-300 relative group overflow-hidden bg-[#0a0a0a]",
              isCustomSelected 
                ? "border-accent shadow-[0_0_25px_-5px_rgba(207,255,4,0.3)] bg-accent/5 ring-1 ring-accent/30" 
                : "border-card-border/50 hover:border-card-border hover:bg-[#111] opacity-80 hover:opacity-100"
            )}
          >
            {/* Rueda de espectro RGB */}
            <div className={cn(
              "relative w-12 h-12 rounded-full overflow-hidden shrink-0 border-[2px] transition-colors duration-300",
              isCustomSelected ? "border-[#0a0a0a]" : "border-transparent"
             )}>
               <div className="absolute inset-0 bg-[conic-gradient(from_0deg,red,yellow,lime,aqua,blue,magenta,red)] opacity-90 transition-transform duration-1000 group-hover:rotate-180"></div>
               {isCustomSelected && (
                 <div className="absolute inset-0 z-10 transition-colors duration-300 shadow-inner" style={{ backgroundColor: customColor }}></div>
               )}
               <input 
                 type="color" 
                 value={customColor}
                 onChange={handleSelectCustom}
                 className="absolute inset-[0px] w-full h-full opacity-0 cursor-pointer z-20 scale-[2]"
                 title="Elegir color personalizado"
               />
            </div>
            
            <div className="flex flex-col items-start flex-1 text-left relative z-10 pointer-events-none">
              <span className={cn("text-[13px] font-bold tracking-wide transition-colors duration-300", isCustomSelected ? "text-accent" : "text-text-primary")}>
                Color Personalizado
              </span>
              <span className="text-[11px] text-text-secondary tracking-wider font-medium">
                {isCustomSelected ? customColor.toUpperCase() : "Abre el espectro RGB"}
              </span>
            </div>

            <div className={cn(
              "w-6 h-6 rounded-full flex items-center justify-center transition-all duration-300 shrink-0",
              isCustomSelected ? "bg-accent shadow-[0_0_15px_rgba(207,255,4,0.5)] scale-100" : "bg-white/5 border border-white/10 scale-90"
            )}>
               <svg className={cn("w-3.5 h-3.5", isCustomSelected ? "text-black" : "text-white/30")} viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                 {isCustomSelected && <path d="M11.6667 3.5L5.25001 9.91667L2.33334 7"></path>}
               </svg>
            </div>
          </button>

        </div>
      </div>

      <div className="px-6 pb-6 mt-auto relative z-20">
        <Button 
          className="w-full h-12 rounded-full text-[14px] font-bold shadow-[0_0_15px_-5px_rgba(207,255,4,0.4)] hover:shadow-[0_0_20px_0_rgba(207,255,4,0.5)]" 
          onClick={onNext}
          disabled={selectedColors.length === 0 && !isCustomSelected}
        >
          Continuar
        </Button>
      </div>
    </div>
  )
}
