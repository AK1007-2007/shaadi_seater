export function cn(...classes: string[]) {
  return classes.filter(Boolean).join(' ')
}

export function formatCurrency(amount: number) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(amount)
}

export function formatDate(date: string | Date) {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(date))
}

export function generateGuestId() {
  return 'gst_' + Math.random().toString(36).substr(2, 9).toUpperCase()
}

export function generateTableId() {
  return 'tbl_' + Math.random().toString(36).substr(2, 5).toUpperCase()
}

export function generateSeatId() {
  return 'seat_' + Math.random().toString(36).substr(2, 6).toUpperCase()
}

export function deepPartialUpdate<T extends object>(original: T, update: Partial<T>): T {
  return { ...original, ...update } as T
}