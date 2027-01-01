import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { getProduct } from '../data/products'
import { CartContext, type CartLine } from './cart-context'

const KEY = 'hb-organic-cart'

function load(): CartLine[] {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as CartLine[]) : []
  } catch {
    return []
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>(load)

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(lines))
  }, [lines])

  const value = useMemo(() => {
    const same = (l: CartLine, slug: string, size: string) => l.slug === slug && l.size === size
    const total = lines.reduce((sum, l) => {
      const product = getProduct(l.slug)
      const price = product?.variants.find((v) => v.size === l.size)?.price ?? (product?.cardVariant?.size === l.size ? product.cardVariant.price : 0)
      return sum + price * l.qty
    }, 0)
    return {
      lines,
      count: lines.reduce((n, l) => n + l.qty, 0),
      total,
      add: (slug: string, size: string, qty = 1) =>
        setLines((prev) =>
          prev.some((l) => same(l, slug, size))
            ? prev.map((l) => (same(l, slug, size) ? { ...l, qty: l.qty + qty } : l))
            : [...prev, { slug, size, qty }],
        ),
      setQty: (slug: string, size: string, qty: number) =>
        setLines((prev) =>
          qty < 1 ? prev.filter((l) => !same(l, slug, size)) : prev.map((l) => (same(l, slug, size) ? { ...l, qty } : l)),
        ),
      remove: (slug: string, size: string) => setLines((prev) => prev.filter((l) => !same(l, slug, size))),
      clear: () => setLines([]),
    }
  }, [lines])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
