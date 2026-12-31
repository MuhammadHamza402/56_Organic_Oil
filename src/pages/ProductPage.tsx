import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ProductCard } from '../components/ProductCard'
import { ProductImage } from '../components/ProductImage'
import { Rating } from '../components/Rating'
import { useCart } from '../context/useCart'
import { getProduct, products } from '../data/products'
import { discountPercent, formatPrice } from '../lib/format'
import NotFound from './NotFound'

export default function ProductPage() {
  const { slug = '' } = useParams()
  const product = getProduct(slug)
  const { add } = useCart()
  const [size, setSize] = useState<string | null>(null)
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  if (!product) return <NotFound />

  const variant = product.variants.find((v) => v.size === size) ?? product.variants[0]
  const off = discountPercent(variant.price, variant.compareAt)
  const related = products.filter((p) => p.slug !== product.slug && p.category === product.category).slice(0, 4)

  const onAdd = () => {
    add(product.slug, variant.size, qty)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <div className="container-page py-6">
      <nav className="mb-4 text-sm text-gray-500" aria-label="Breadcrumb">
        <Link to="/" className="hover:text-forest-800">Home</Link> / <Link to="/shop" className="hover:text-forest-800">Shop</Link> / <span className="text-forest-800">{product.name}</span>
      </nav>
      <div className="grid gap-8 md:grid-cols-2">
        <div className="aspect-square overflow-hidden rounded-3xl ring-1 ring-forest-100"><ProductImage product={product} /></div>
        <div>
          <Rating value={product.rating} count={product.reviews} />
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#c88b2b]">Natural hair oil</p>
          <h1 className="mt-2 font-display text-4xl font-bold leading-tight text-[#123b2b] sm:text-[42px]">{product.name}</h1>
          <div className="mt-3 h-1 w-16 rounded-full bg-[#c88b2b]" aria-hidden="true" />
          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-3xl font-bold text-forest-800">{formatPrice(variant.price)}</span>
            {variant.compareAt && <span className="text-lg text-gray-400 line-through">{formatPrice(variant.compareAt)}</span>}
            {off > 0 && <span className="rounded-full bg-gold-500 px-2.5 py-1 text-xs font-bold text-white">SAVE {off}%</span>}
          </div>
          <p className="mt-4 text-gray-700">{product.description}</p>

          <p className="mt-4 text-sm font-semibold text-forest-800">Size</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {product.variants.map((v) => (
              <button key={v.size} type="button" aria-pressed={v.size === variant.size} onClick={() => setSize(v.size)}
                className={`rounded-full px-4 py-2 text-sm font-medium cursor-pointer ${v.size === variant.size ? 'bg-forest-800 text-white' : 'bg-white text-forest-800 ring-1 ring-forest-100 hover:bg-forest-100'}`}>
                {v.size}
              </button>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-4">
            <div className="flex items-center rounded-full bg-white ring-1 ring-forest-100">
              <button type="button" className="h-11 w-11 text-lg cursor-pointer" aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
              <span className="w-8 text-center font-semibold" aria-live="polite">{qty}</span>
              <button type="button" className="h-11 w-11 text-lg cursor-pointer" aria-label="Increase quantity" onClick={() => setQty((q) => q + 1)}>+</button>
            </div>
            <button type="button" className="btn btn-gold flex-1 sm:flex-none sm:px-10" onClick={onAdd}>
              {added ? '✔ Added to cart' : 'ADD TO CART'}
            </button>
          </div>

          <ul className="mt-5 space-y-2 text-sm text-gray-700">
            {product.benefits.map((b) => <li key={b}>✔ {b}</li>)}
          </ul>
          <p className="mt-4 rounded-xl bg-forest-50 p-4 text-sm text-forest-800">🚚 Cash on delivery available • Free delivery over Rs. 5,000</p>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-10">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#c88b2b]">More natural care</p>
          <h2 className="mt-2 font-display text-4xl font-bold text-[#123b2b]">You may also like</h2>
          <div className="mt-3 h-1 w-16 rounded-full bg-[#c88b2b]" aria-hidden="true" />
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        </section>
      )}
    </div>
  )
}
