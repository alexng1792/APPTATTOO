import React from 'react'
import { Button } from '@/components/ui/Button'

export function UploadedPreviewStep({ appData, onNext, onBack }) {
  const { imageSrc, fileName } = appData
  const preview = imageSrc || ''

  return (
    <div className="flex flex-col h-full animate-in fade-in duration-500">
      <div className="flex-1 px-6 flex flex-col pt-5 gap-6">
        
        <div className="flex flex-col gap-1 text-center items-center">
          <h2 className="text-[36px] leading-[1.1] font-bold tracking-tight text-text-primary">Referencia lista</h2>
          <p className="text-text-secondary text-[13px]">Analizaremos esta imagen para extraer la vibra.</p>
        </div>

        <div className="flex-1 relative w-full flex flex-col items-center justify-center pb-2">
          
          <div className="relative w-full max-w-[280px] aspect-[4/5] rounded-[32px] overflow-hidden group shadow-[0_15px_40px_-5px_rgba(0,0,0,0.8)] border-[2px] border-[#111]">
            <img 
              src={preview} 
              alt="Referencia" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            
            <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-[#030303]/30 to-transparent opacity-80 pointer-events-none"></div>
            <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-[32px] pointer-events-none"></div>

            {/* Badge Status */}
            <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 flex items-center gap-1.5 shadow-lg max-w-[80%]">
               <div className="w-2 h-2 rounded-full bg-accent shadow-[0_0_8px_theme(colors.accent.DEFAULT)]"></div>
               <span className="text-[10px] font-bold text-white uppercase tracking-wider truncate">
                 {fileName ? fileName : 'Cargada HD'}
               </span>
            </div>
          </div>
          {fileName && (
            <div className="mt-4 animate-in fade-in slide-in-from-top-2 duration-700">
               <span className="text-[11px] font-medium text-text-secondary/70 italic px-4 text-center block max-w-[200px] truncate mx-auto">
                 Archivo: {fileName}
               </span>
            </div>
          )}
        </div>
      </div>

      <div className="px-6 pb-6 mt-auto relative z-20 flex flex-col gap-3">
        <Button 
          className="w-full h-12 rounded-full text-[14px] font-bold shadow-[0_0_15px_-5px_rgba(207,255,4,0.4)] hover:shadow-[0_0_20px_0_rgba(207,255,4,0.5)] flex items-center justify-center gap-2 group" 
          onClick={onNext}
        >
          <span>Generar Tatuajes</span>
          <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
        </Button>
        <button 
          onClick={onBack || (() => window.history.back())}
          className="w-full h-12 rounded-full text-[13px] font-bold text-text-secondary hover:text-white transition-colors duration-300 flex items-center justify-center gap-2"
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="11 17 6 12 11 7"></polyline><polyline points="18 17 13 12 18 7"></polyline></svg>
          Cambiar o descartar imagen
        </button>
      </div>
    </div>
  )
}
