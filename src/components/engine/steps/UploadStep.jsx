import React, { useState, useRef } from 'react'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils'

export function UploadStep({ onNext }) {
  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef(null)
  
  const handleDragOver = (e) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const processFile = (file) => {
    if (file && file.type.startsWith('image/')) {
      const imageUrl = URL.createObjectURL(file)
      onNext({
        imageSrc: imageUrl,
        fileName: file.name
      })
    }
  }

  const handleDrop = (e) => {
    e.preventDefault()
    setIsDragging(false)
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFile(e.dataTransfer.files[0])
    }
  }

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      processFile(e.target.files[0])
    }
  }

  const handleUploadClick = () => {
    fileInputRef.current?.click()
  }

  return (
    <div className="flex flex-col h-full animate-in fade-in duration-500">
      <div className="flex-1 px-6 flex flex-col pt-5 gap-6">
        
        <div className="flex flex-col gap-1 text-center items-center">
          <h2 className="text-[36px] leading-[1.1] font-bold tracking-tight text-text-primary">Tu Referencia</h2>
          <p className="text-text-secondary text-[13px] px-2">Sube una imagen para que la IA entienda exactamente tu vibra.</p>
        </div>

        <div className="flex-1 flex flex-col items-center justify-center w-full h-full relative pb-4">
          
          <div 
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={handleUploadClick}
            className={cn(
              "relative w-full max-w-[280px] aspect-[4/5] rounded-[32px] mx-auto flex flex-col items-center justify-center cursor-pointer overflow-hidden transition-all duration-500 group",
              isDragging ? "bg-accent/10 border-accent scale-105" : "bg-[#0a0a0a] border-card-border/60 hover:bg-[#111] hover:border-card-border"
            )}
          >
            {/* Borde punteado SVG interactivo */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-50 group-hover:opacity-100 transition-opacity duration-500" width="100%" height="100%">
               <rect x="2" y="2" width="calc(100% - 4px)" height="calc(100% - 4px)" rx="30" fill="none" strokeWidth="2" strokeDasharray="8 8" className={cn("transition-colors duration-500", isDragging ? "stroke-accent" : "stroke-white/20 group-hover:stroke-accent/50")}></rect>
            </svg>

            {/* Icono animado */}
            <div className={cn(
               "w-16 h-16 rounded-full flex items-center justify-center mb-6 transition-all duration-500 relative z-10",
               isDragging ? "bg-accent text-black scale-110 shadow-[0_0_25px_rgba(207,255,4,0.6)]" : "bg-white/5 text-white/50 group-hover:bg-accent/20 group-hover:text-accent group-hover:shadow-[0_0_20px_rgba(207,255,4,0.2)] group-hover:scale-105"
            )}>
              <svg className="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                 <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                 <polyline points="17 8 12 3 7 8"></polyline>
                 <line x1="12" y1="3" x2="12" y2="15"></line>
              </svg>
            </div>

            <div className="flex flex-col items-center gap-2 relative z-10 px-6 text-center">
              <span className={cn("text-[16px] font-bold transition-colors duration-300", isDragging ? "text-accent" : "text-text-primary")}>
                Arrastra tu imagen
              </span>
              <span className="text-[12px] text-text-secondary px-4 leading-relaxed">
                PNG, JPG o WEBP. <br/>Toca para explorar tus archivos.
              </span>
            </div>

            {/* Glow de fondo */}
            <div className={cn(
              "absolute inset-0 bg-[radial-gradient(circle_at_center,theme(colors.accent.DEFAULT)_0%,transparent_100%)] transition-opacity duration-700 pointer-events-none mix-blend-screen",
              isDragging ? "opacity-20 blur-xl scale-150" : "opacity-0 scale-50"
            )}></div>
          </div>

        </div>
      </div>

      <div className="px-6 pb-6 mt-auto relative z-20 flex flex-col gap-3">
        <input 
          type="file" 
          ref={fileInputRef} 
          onChange={handleFileChange} 
          accept="image/*" 
          className="hidden" 
        />
        <Button 
          className="w-full h-12 rounded-full text-[14px] font-bold shadow-[0_0_15px_-5px_rgba(207,255,4,0.4)] hover:shadow-[0_0_20px_0_rgba(207,255,4,0.5)]" 
          onClick={handleUploadClick}
        >
          Subir Referencia
        </Button>
        <button 
          onClick={() => onNext(null)}
          className="w-full h-12 rounded-full text-[13px] font-bold text-text-secondary hover:text-white transition-colors duration-300"
        >
          No tengo inspiración visual (Omitir)
        </button>
      </div>
    </div>
  )
}
