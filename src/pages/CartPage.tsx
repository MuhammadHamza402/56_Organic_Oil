import { Link } from 'react-router-dom'
import { ProductImage } from '../components/ProductImage'
import { useCart } from '../context/useCart'
import { getProduct } from '../data/products'
import { formatPrice } from '../lib/format'

export default function CartPage() {
  const { lines, total, setQty, remove, clear } = useCart()

  if (lines.length === 0) {
    return (
      <div className="container-page py-12 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#c88b2b]">Your basket</p>
        <h1 className="mt-3 font-display text-4xl font-bold text-[#123b2b] sm:text-[42px]">Your cart is empty</h1>
        <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-[#c88b2b]" aria-hidden="true" />
        <p className="mt-2 text-gray-600">Add a few oils and they will show up here.</p>
        <Link to="/shop" className="btn btn-gold mt-6">Start shopping</Link>
      </div>
    )
  }

  return (
    <div className="container-page py-8">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#c88b2b]">Your basket</p>
      <h1 className="mt-3 font-display text-4xl font-bold text-[#123b2b] sm:text-[42px]">Your Cart</h1>
      <div className="mt-3 h-1 w-16 rounded-full bg-[#c88b2b]" aria-hidden="true" />
      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_340px]">
        <ul className="space-y-4">
          {lines.map((l) => {
            const p = getProduct(l.slug)
            const v = p?.variants.find((x) => x.size === l.size) ?? (p?.cardVariant?.size === l.size ? p.cardVariant : undefined)
            if (!p || !v) return null
            return (
              <li key={l.slug + l.size} className="flex gap-4 rounded-2xl bg-white p-4 ring-1 ring-forest-100">
                <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl"><ProductImage product={p} /></div>
                <div className="flex flex-1 flex-col justify-between">
                  <div>
                    <Link to={`/product/${p.slug}`} className="font-display font-bold text-forest-800 hover:text-forest-600">{p.name}</Link>
                    <p className="text-sm text-gray-500">{l.size} · {formatPrice(v.price)}</p>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center rounded-full ring-1 ring-forest-100">
                      <button type="button" className="h-8 w-8 cursor-pointer" aria-label="Decrease quantity" onClick={() => setQty(l.slug, l.size, l.qty - 1)}>−</button>
                      <span className="w-6 text-center text-sm">{l.qty}</span>
                      <button type="button" className="h-8 w-8 cursor-pointer" aria-label="Increase quantity" onClick={() => setQty(l.slug, l.size, l.qty + 1)}>+</button>
                    </div>
                    <span className="font-bold text-forest-800">{formatPrice(v.price * l.qty)}</span>
                    <button type="button" className="text-sm text-red-700 hover:underline cursor-pointer" onClick={() => remove(l.slug, l.size)}>Remove</button>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
        <aside className="h-fit rounded-2xl bg-white p-6 ring-1 ring-forest-100">
          <h2 className="text-xl font-bold text-forest-800">Order summary</h2>
          <dl className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between"><dt>Subtotal</dt><dd>{formatPrice(total)}</dd></div>
            <div className="flex justify-between"><dt>Delivery</dt><dd>{total >= 5000 ? 'Free' : 'Calculated at checkout'}</dd></div>
            <div className="flex justify-between border-t border-forest-100 pt-3 text-base font-bold text-forest-800"><dt>Total</dt><dd>{formatPrice(total)}</dd></div>
          </dl>
          <button type="button" className="btn btn-gold mt-5 w-full" onClick={() => alert('Demo site: checkout is not connected yet.')}>
            PROCEED TO CHECKOUT
          </button>
          <button type="button" className="mt-3 w-full text-sm text-gray-500 hover:underline cursor-pointer" onClick={clear}>Clear cart</button>
        </aside>
      </div>
    </div>
  )
}
