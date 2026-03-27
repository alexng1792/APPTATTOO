import React, { useMemo } from 'react'
import { Settings2, Upload, Maximize2, Camera, Check, Sparkles } from 'lucide-react'
import { cn } from '@/lib/utils'

const phases = [
  {
    icon: Settings2,
    title: 'Descríbenos tu idea',
    description: 'Cuéntanos que tienes en mente, ubicación, estilo y tamaño',
    stepRange: [0, 4], // Pasos 0-4 (Idea, Placement, Style, Color, Size)
  },
  {
    icon: Upload,
    title: 'Sube una Referencia',
    description: 'Adjunta imágenes para personalizar tu diseño',
    stepRange: [5, 6], // Pasos 5-6 (Upload, Preview)
  },
  {
    icon: Maximize2,
    title: 'Edita tus Resultados',
    description: 'La IA genera opciones que puedes refinar',
    stepRange: [7, 8], // Pasos 7-8 (Loading, Results)
  },
  {
    icon: Camera,
    title: 'Visualiza en tu Cuerpo',
    description: 'Mira cómo queda el tatuaje sobre ti',
    stepRange: [9, 9], // Paso 9 (FinalResult)
  }
]

// Calcular qué fase está activa según el paso actual del formulario
function getPhaseStatus(phaseIndex, currentStep) {
  const phase = phases[phaseIndex]
  if (currentStep > phase.stepRange[1]) return 'completed'
  if (currentStep >= phase.stepRange[0] && currentStep <= phase.stepRange[1]) return 'active'
  return 'pending'
}

// Líneas SVG curvas que conectan las tarjetas en el grid 2×2
function ConnectingLines({ currentStep }) {
  const getLineColor = (fromPhase) => {
    const status = getPhaseStatus(fromPhase, currentStep)
    if (status === 'completed') return '#CFFF04'
    if (status === 'active') return 'rgba(207, 255, 4, 0.5)'
    return 'rgba(255, 255, 255, 0.08)'
  }

  const getLineOpacity = (fromPhase) => {
    const status = getPhaseStatus(fromPhase, currentStep)
    return status === 'pending' ? 0.3 : 1
  }

  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
      viewBox="0 0 520 380"
      preserveAspectRatio="none"
      fill="none"
    >
      {/* Línea 1→2 (horizontal arriba, con curva) */}
      <path
        d="M 230 90 C 260 90, 260 90, 290 90"
        stroke={getLineColor(0)}
        strokeWidth="2"
        opacity={getLineOpacity(0)}
        className="svg-connecting-line"
        strokeLinecap="round"
      />
      {/* Punto viajero en línea 1→2 */}
      {getPhaseStatus(0, currentStep) === 'active' && (
        <circle r="4" fill="#CFFF04" opacity="0.9">
          <animateMotion
            dur="2s"
            repeatCount="indefinite"
            path="M 230 90 C 260 90, 260 90, 290 90"
          />
        </circle>
      )}

      {/* Línea 2→4 (vertical derecha, con curva hacia abajo) */}
      <path
        d="M 390 170 C 390 210, 390 210, 390 230"
        stroke={getLineColor(1)}
        strokeWidth="2"
        opacity={getLineOpacity(1)}
        className="svg-connecting-line"
        strokeLinecap="round"
      />
      {getPhaseStatus(1, currentStep) === 'active' && (
        <circle r="4" fill="#CFFF04" opacity="0.9">
          <animateMotion
            dur="2s"
            repeatCount="indefinite"
            path="M 390 170 C 390 210, 390 210, 390 230"
          />
        </circle>
      )}

      {/* Línea 3→4 (horizontal abajo) */}
      <path
        d="M 230 310 C 260 310, 260 310, 290 310"
        stroke={getLineColor(2)}
        strokeWidth="2"
        opacity={getLineOpacity(2)}
        className="svg-connecting-line"
        strokeLinecap="round"
      />
      {getPhaseStatus(2, currentStep) === 'active' && (
        <circle r="4" fill="#CFFF04" opacity="0.9">
          <animateMotion
            dur="2s"
            repeatCount="indefinite"
            path="M 230 310 C 260 310, 260 310, 290 310"
          />
        </circle>
      )}
    </svg>
  )
}

// Tarjeta individual de proceso
function ProcessCard({ phase, index, status, onClick }) {
  const Icon = phase.icon
  const isActive = status === 'active'
  const isCompleted = status === 'completed'

  return (
    <div
      className={cn(
        "process-card relative flex flex-col gap-4 p-6 rounded-[32px] border backdrop-blur-sm text-left transition-all duration-500 group",
        isActive && "process-card--active bg-accent/10 border-accent",
        isCompleted && "process-card--completed bg-background-secondary/80 border-accent/30",
        !isActive && !isCompleted && "bg-background-secondary/40 border-white/5"
      )}
    >
      {/* Icono */}
      <div className={cn(
        "w-12 h-12 rounded-full flex items-center justify-center border transition-all duration-300",
        isActive && "bg-accent/15 text-accent border-accent/40 shadow-[0_0_15px_rgba(207,255,4,0.3)]",
        isCompleted && "bg-accent/20 text-accent border-accent/40",
        !isActive && !isCompleted && "bg-background-primary text-text-secondary border-white/10 group-hover:border-white/20 group-hover:text-text-primary"
      )}>
        {isCompleted ? (
          <Check size={22} strokeWidth={3} className="process-card__check" />
        ) : (
          <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
        )}
      </div>

      {/* Texto */}
      <div>
        <h3 className={cn(
          "text-lg font-semibold leading-snug mb-1 transition-colors duration-300",
          isActive && "text-white",
          isCompleted && "text-white/80",
          !isActive && !isCompleted && "text-text-secondary group-hover:text-white/70"
        )}>
          {phase.title}
        </h3>
        <p className={cn(
          "text-sm leading-relaxed transition-colors duration-300",
          isActive && "text-text-secondary",
          isCompleted && "text-text-secondary/60",
          !isActive && !isCompleted && "text-text-secondary/40 group-hover:text-text-secondary/60"
        )}>
          {phase.description}
        </p>
      </div>



      {/* Badge completado */}
      {isCompleted && (
        <div className="absolute top-3 right-3 text-[10px] font-bold tracking-widest uppercase text-accent/60">
          ✓
        </div>
      )}

      {/* Número de paso */}
      <div className={cn(
        "absolute bottom-3 right-4 text-[11px] font-mono tracking-wider transition-colors",
        isActive ? "text-accent/60" : "text-white/10"
      )}>
        0{index + 1}
      </div>
    </div>
  )
}

// Componente principal
export function ProcessExplanation({ currentStep = 0, onStepClick }) {
  const activePhaseIndex = useMemo(() => {
    for (let i = phases.length - 1; i >= 0; i--) {
      if (currentStep >= phases[i].stepRange[0]) return i
    }
    return 0
  }, [currentStep])

  const progress = useMemo(() => {
    return Math.round(((currentStep + 1) / 10) * 100)
  }, [currentStep])

  const dynamicSubtitles = [
    'Configura el diseño ideal de tu tatuaje paso a paso',
    'Añade referencias para mayor precisión',
    'Nuestra IA creará opciones únicas para ti',
    '¡Tu diseño está listo para visualizar!',
  ]

  return (
    <div className="flex flex-col gap-10 lg:pr-8">
      {/* Header dinámico */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-accent text-sm font-semibold tracking-widest uppercase">
          <Sparkles size={16} className="animate-pulse" />
          <span>Proceso Interactivo</span>
        </div>
        <h2 className="text-6xl md:text-[4.8rem] font-futura font-black tracking-[0.03em] text-white uppercase leading-[1.2] [-webkit-text-stroke:1.2px_white] [paint-order:stroke_fill]">
          ¿Cómo Funciona?
        </h2>
        <p className="text-text-secondary text-lg max-w-md transition-all duration-500" key={activePhaseIndex}>
          {dynamicSubtitles[activePhaseIndex]}
        </p>
      </div>

      {/* Barra de progreso */}
      <div className="space-y-2">
        <div className="flex justify-between items-center text-xs">
          <span className="text-text-secondary font-medium tracking-wide">Progreso</span>
          <span className="text-accent font-bold tabular-nums">{progress}%</span>
        </div>
        <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
          <div
            className="progress-bar-fill h-full rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Grid 2×2 con líneas SVG */}
      <div className="relative">
        <ConnectingLines currentStep={currentStep} />
        <div className="grid grid-cols-2 gap-4 relative z-10">
          {phases.map((phase, index) => (
            <ProcessCard
              key={index}
              phase={phase}
              index={index}
              status={getPhaseStatus(index, currentStep)}
            />
          ))}
        </div>
      </div>


    </div>
  )
}
