import React from 'react'
import { cn } from '@/lib/utils'

export const Button = React.forwardRef(({ className, variant = 'primary', size = 'default', children, ...props }, ref) => {
  const baseStyles = "inline-flex items-center justify-center rounded-full font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent-soft disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]"
  
  const variants = {
    primary: "bg-accent text-background-primary hover:bg-[#d8ff33] shadow-glow-accent hover:shadow-[0_0_25px_0_rgba(207,255,4,0.5)]",
    secondary: "bg-card border border-card-border text-text-primary hover:border-accent hover:shadow-glow-accent hover:text-accent",
    ghost: "bg-transparent text-text-secondary hover:text-text-primary hover:bg-card",
  }

  const sizes = {
    default: "h-12 px-6 py-3 text-base",
    sm: "h-10 px-4 py-2 text-sm",
    lg: "h-14 px-8 py-4 text-lg",
  }

  return (
    <button
      ref={ref}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  )
})

Button.displayName = 'Button'
