import React from 'react'
import { cn } from '@/lib/utils'

export const Section = React.forwardRef(({ className, children, ...props }, ref) => {
  return (
    <section ref={ref} className={cn("py-20 md:py-32", className)} {...props}>
      <div className="w-full max-w-[1240px] mx-auto px-6 md:px-8">
        {children}
      </div>
    </section>
  )
})

Section.displayName = 'Section'
