import { cva, type VariantProps } from 'class-variance-authority'
import type { ComponentProps } from 'react'
import { cn } from '@/lib/utils'

const buttonVariants = cva(
  'inline-flex min-h-11 items-center justify-center rounded-md text-sm font-medium transition-colors',
  {
    variants: {
      variant: {
        outline:
          'border border-border bg-surface text-foreground hover:bg-surface-elevated',
        ghost: 'text-foreground hover:bg-surface-elevated',
      },
      size: {
        default: 'gap-2 px-4',
        icon: 'size-11',
      },
    },
    defaultVariants: { variant: 'outline', size: 'default' },
  },
)

export function Button({
  className,
  variant,
  size,
  type = 'button',
  ...props
}: ComponentProps<'button'> & VariantProps<typeof buttonVariants>) {
  return (
    <button
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  )
}
