import { createContext } from 'react'

export interface CartLine { slug: string; size: string; qty: number }

export interface CartContextValue {
  lines: CartLine[]
  count: number
  total: number
  add: (slug: string, size: string, qty?: number) => void
  setQty: (slug: string, size: string, qty: number) => void
  remove: (slug: string, size: string) => void
  clear: () => void
}

export const CartContext = createContext<CartContextValue | null>(null)
