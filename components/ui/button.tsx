"use client"

import { cn } from '@/lib/utils'

export function Button({ className, variant = 'primary', ...props }: any) {
  const variants = {
    primary: 'bg-accent text-bg hover:bg-accent/90',
    secondary: 'bg-card text-foreground hover:bg-border',
    danger: 'bg-danger text-white hover:bg-danger/90',
    success: 'bg-success text-white hover:bg-success/90',
    ghost: 'hover:bg-border',
  }

  return (
    <button
      className={cn(
        'inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none',
        variants[variant],
        className
      )}
      {...props}
    />
  )
}

export function Card({ className, children }: any) {
  return (
    <div className={cn('rounded-lg border-border/50 p-6', className)}>
      {children}
    </div>
  )
}

export function Input({ className, type = 'text', placeholder, ...props }: any) {
  return (
    <input
      type={type}
      className={cn('w-full rounded-md border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent/40', className)}
      placeholder={placeholder}
      {...props}
    />
  )
}

export function Select({ className, options, value, onChange, ...props }: any) {
  return (
    <select
      className={cn('w-full rounded-md border-border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent/40', className)}
      value={value}
      onChange={onChange}
      {...props}
    >
      {options.map((option: any) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  )
}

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