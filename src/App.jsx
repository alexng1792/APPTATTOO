import { useState } from 'react'
import { TattooAppExperience } from './components/engine/TattooAppExperience'
import { ProcessExplanation } from './components/layout/ProcessExplanation'
import { Section } from './components/layout/Section'

export default function App() {
  const [currentStep, setCurrentStep] = useState(0)

  const handleStepClick = (stepIndex) => {
    setCurrentStep(stepIndex)
  }

  return (
    <div className="h-screen bg-background-primary flex flex-col items-center justify-center overflow-hidden selection:bg-accent selection:text-black">
      <Section className="py-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          {/* Columna Izquierda: Proceso Interactivo */}
          <div className="order-2 lg:order-1 lg:sticky lg:top-12">
            <ProcessExplanation 
              currentStep={currentStep} 
              onStepClick={handleStepClick} 
            />
          </div>

          {/* Columna Derecha: Formulario Interactivo */}
          <div className="order-1 lg:order-2 flex justify-center">
            <TattooAppExperience 
              currentStep={currentStep}
              setCurrentStep={setCurrentStep}
            />
          </div>
          
        </div>
      </Section>
    </div>
  )
}
