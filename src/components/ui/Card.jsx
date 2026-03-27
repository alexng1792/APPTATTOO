import React from 'react'
import { cn } from '@/lib/utils'

export const Card = React.forwardRef(({ className, active, children, as: Component = 'div', ...props }, ref) => {
  return (
    <Component
      ref={ref}
      className={cn(
        "bg-card rounded-large border border-card-border shadow-card transition-all duration-300",
        active ? "border-accent shadow-glow-accent -translate-y-1" : "hover:-translate-y-0.5 hover:border-text-secondary/30",
        className
      )}
      {...props}
    >
      {children}
    </Component>
  )
})

Card.displayName = 'Card'
