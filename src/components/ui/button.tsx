import { cn } from '@/lib/cn'
import { type ButtonHTMLAttributes, forwardRef } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline' | 'ghost'
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', ...props }, ref) => {
    const variants = {
      default: 'bg-[#C6FF3D] text-[#0B0B0F] hover:bg-[#d4ff5a]',
      outline: 'border border-[#26262C] text-[#F5F5F5] hover:border-[#C6FF3D] hover:text-[#C6FF3D]',
      ghost: 'text-[#A8A8B3] hover:text-[#F5F5F5]',
    }
    return (
      <button
        ref={ref}
        className={cn(
          'inline-flex items-center justify-center font-display font-black rounded-xl px-4 py-2 text-sm transition-colors disabled:opacity-50 disabled:pointer-events-none',
          variants[variant],
          className,
        )}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'

export { Button }
