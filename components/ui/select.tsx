"use client"

import { cn } from '@/lib/utils'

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