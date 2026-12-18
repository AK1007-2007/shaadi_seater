"use client"

import { cn } from '@/lib/utils'

export function Badge({ className, variant = 'default', ...props }: any) {
  const variants = {
    default: 'bg-border text-muted',
    success: 'bg-success/10 text-success',
    danger: 'bg-danger/10 text-danger',
    warning: 'bg-warning/10 text-warning',
    info: 'bg-info/10 text-info',
  }

  return (
    <span className={cn('inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium', variants[variant], className)} {...props} />
  )
}