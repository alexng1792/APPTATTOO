import React from 'react'
import { ChevronLeft } from 'lucide-react'
import { cn } from '@/lib/utils'
import { IdeaStep } from './steps/IdeaStep'
import { PlacementStep } from './steps/PlacementStep'
import { StyleStep } from './steps/StyleStep'
import { ColorStep } from './steps/ColorStep'
import { SizeStep } from './steps/SizeStep'
import { UploadStep } from './steps/UploadStep'
import { UploadedPreviewStep } from './steps/UploadedPreviewStep'
import { LoadingStep } from './steps/LoadingStep'
import { ResultsStep } from './steps/ResultsStep'
import { FinalResultStep } from './steps/FinalResultStep'

const steps = [
  IdeaStep,
  PlacementStep,
  StyleStep,
  ColorStep,
  SizeStep,
  UploadStep,
  UploadedPreviewStep,
  LoadingStep,
  ResultsStep,
  FinalResultStep
]

export function TattooAppExperience({ currentStep, setCurrentStep }) {
  const [appData, setAppData] = React.useState({
    imageSrc: null,
    style: null,
    color: null,
    size: null
  })

  const handleNext = (newData = null) => {
    // Si newData es un objeto de evento de React (SyntheticEvent), lo ignoramos
    const isReactEvent = newData && typeof newData === 'object' && ('nativeEvent' in newData || 'target' in newData);
    
    if (newData && !isReactEvent) {
      if (typeof newData === 'object') {
        setAppData(prev => ({ ...prev, ...newData }))
      } else if (typeof newData === 'string') {
        // Fallback para cuando se pasa solo el string del imageSrc
        setAppData(prev => ({ ...prev, imageSrc: newData }))
      }
    }

    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1)
    }
  }

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1)
    }
  }

  const CurrentStepComponent = steps[currentStep]

  // Ocultar header en loading y en FinalResult (ahora índices 7 y 9)
  const hideHeaderSteps = [7, 9]
  const showHeader = !hideHeaderSteps.includes(currentStep)

  return (
    <div className="w-full max-w-[440px] mx-auto h-[92vh] max-h-[850px] bg-background-primary border border-card-border/50 sm:rounded-[40px] shadow-[0_0_50px_-15px_rgba(0,0,0,0.8)] relative overflow-hidden flex flex-col transition-all duration-300">
      {/* App Header */}
      {showHeader && (
        <div className="flex items-center justify-between p-5 border-b border-card-border/40 bg-background-primary/95 backdrop-blur-xl z-10 sticky top-0">
          <button 
            onClick={handleBack}
            disabled={currentStep === 0}
            className="p-2 -ml-2 text-text-secondary hover:text-text-primary disabled:opacity-0 transition-opacity"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div className="flex flex-col items-center gap-1.5">
            <div className="text-[11px] font-bold tracking-[0.2em] text-text-secondary uppercase">
              Paso {currentStep + 1} de {steps.length}
            </div>
            <div className="flex gap-1">
              {steps.map((_, i) => (
                <div
                  key={i}
                  className={cn(
                    "h-1 rounded-full transition-all duration-400",
                    i === currentStep
                      ? "w-4 bg-accent shadow-[0_0_8px_rgba(207,255,4,0.4)]"
                      : i < currentStep
                        ? "w-1 bg-accent/40"
                        : "w-1 bg-white/10"
                  )}
                />
              ))}
            </div>
          </div>
          <div className="w-10"></div> {/* Spacer para centrar flexbox */}
        </div>
      )}

      {/* App Content */}
      <div className="flex-1 overflow-y-auto relative scrollbar-hide pt-2">
         <CurrentStepComponent 
          onNext={handleNext} 
          onBack={handleBack} 
          appData={appData}
          imageSrc={appData.imageSrc}
        />
      </div>
    </div>
  )
}
