import React from 'react'
import { Button } from '@/components/ui/Button'

export function FinalResultStep({ appData }) {
  // Simulamos un click a la landing o agenda
  const handleConversion = () => {
    alert("¡Lead capturado con éxito! Redirigiendo a Calendly/WhatsApp...");
  }

  // Imagen seleccionada en el paso anterior (ResultsStep)
  const src = appData?.url || 'https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?w=800&q=80'

  return (
    <div className="flex flex-col h-full animate-in zoom-in-95 fade-in duration-700 bg-[#030303] overflow-hidden">
      
      {/* 
        Imagen inmersiva hero.
        Toma una porción mayoritaria de la carta.
      */}
      <div className="relative w-full h-[55%] min-h-[280px] overflow-hidden">
         <img 
           src={src} 
           className="absolute inset-0 w-full h-full object-cover transform scale-100 transition-transform duration-[10s] hover:scale-110 ease-out" 
           alt="Tatuaje Final"
         />
         
         <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-[#030303]/10 to-transparent"></div>
                  <div className="absolute top-5 right-5 px-4 py-1.5 bg-black/60 backdrop-blur-md rounded-full border border-white/10 flex items-center gap-1.5 shadow-lg animate-in slide-in-from-top-4 duration-500 delay-300 fill-mode-both">
            <svg className="w-3.5 h-3.5 text-accent animate-pulse" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="8" x2="12" y2="12"></line>
              <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
            <span className="text-[10px] font-bold text-white tracking-widest uppercase truncate max-w-[180px]">Calcula tu presupuesto gratis</span>
          </div>
      </div>

      {/* Contenido de Conversión Inferior (Lead Generation CTA) */}
      <div className="flex-1 px-7 py-6 flex flex-col gap-6 justify-between bg-[#030303] relative z-10">
        
        {/* Glow tras las letras */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[200px] h-[100px] bg-accent/10 blur-[50px] pointer-events-none -mt-10"></div>

        <div className="flex flex-col gap-2 -mt-10 relative z-20">
          <h2 className="text-[34px] font-bold tracking-tight text-white drop-shadow-md leading-[1.1] animate-in slide-in-from-bottom-2 fade-in duration-500 delay-300 fill-mode-both whitespace-nowrap">
            Tu tatuaje está listo
          </h2>
          <p className="text-text-secondary text-[13.5px] max-w-[300px] leading-relaxed mt-2 animate-in slide-in-from-bottom-2 fade-in duration-500 delay-500 fill-mode-both line-clamp-2">
            Hemos guardado y procesado tu concepto original. El archivo fuente se encuentra asegurado.
          </p>
        </div>

        <div className="flex flex-col gap-3 mt-auto shrink-0 animate-in slide-in-from-bottom-4 fade-in duration-700 delay-700 fill-mode-both">
          <Button 
            className="w-full h-14 rounded-full text-[15px] font-extrabold shadow-[0_0_25px_-5px_rgba(207,255,4,0.5)] hover:shadow-[0_0_35px_0_rgba(207,255,4,0.7)] text-black" 
            onClick={handleConversion}
          >
            Agendar Sesión
          </Button>
          <button 
            className="w-full h-12 rounded-full text-[13px] font-bold text-white bg-white/5 border border-white/10 hover:bg-white/10 transition-colors duration-300 backdrop-blur-md"
            onClick={() => alert('Descargando PDF HQ...')}
          >
            Descargar Imagen en HD
          </button>
        </div>

      </div>
    </div>
  )
}
