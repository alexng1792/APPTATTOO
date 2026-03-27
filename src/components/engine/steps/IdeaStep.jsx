import React, { useState } from 'react'
import { Button } from '@/components/ui/Button'

export function IdeaStep({ onNext }) {
  const [idea, setIdea] = useState('')

  return (
    <div className="flex flex-col h-full animate-in fade-in duration-500">
      <div className="flex-1 px-8 py-6 flex flex-col gap-8">
        <div className="space-y-3">
          <h2 className="text-[42px] leading-[0.9] font-bold tracking-tight text-text-primary">Describe tu idea</h2>
          <p className="text-text-secondary text-[15px] leading-relaxed pr-4">
            Cuéntanos en detalle qué tienes en mente. Mientras más específico sea tu concepto, más preciso será nuestro diseño.
          </p>
        </div>
        
        <div className="flex-1 flex flex-col gap-4">
          <label htmlFor="idea" className="text-[11px] font-bold text-text-primary/70 tracking-[0.2em] uppercase ml-1">
            Describe tu tatuaje
          </label>
          <div className="relative flex-1 flex flex-col group">
            <div className="absolute -inset-0.5 bg-gradient-to-b from-card-border/50 to-transparent rounded-[24px] blur-[2px] opacity-0 group-focus-within:opacity-100 transition-opacity duration-500 pointer-events-none" />
            <textarea
              id="idea"
              value={idea}
              onChange={(e) => setIdea(e.target.value)}
              placeholder="Ejemplo: Un dragón volando sobre flores de sakura en estilo blackwork..."
              className="w-full flex-1 relative bg-[#0a0a0a] border border-card-border/60 rounded-[22px] p-6 text-text-primary placeholder:text-text-secondary/30 placeholder:italic focus:outline-none focus:border-accent/50 focus:bg-[#0c0c0c] transition-all duration-300 shadow-inner text-lg leading-relaxed resize-none"
            />
          </div>
        </div>
      </div>
      
      <div className="px-8 pb-8 pt-4 mt-auto">
        <Button 
          className="w-full h-14 rounded-full text-[15px] font-bold shadow-[0_0_20px_-5px_rgba(207,255,4,0.4)] hover:shadow-[0_0_30px_0_rgba(207,255,4,0.6)]" 
          onClick={() => onNext({ idea })}
          disabled={idea.trim().length < 5}
        >
          Continuar
        </Button>
      </div>
    </div>
  )
}
