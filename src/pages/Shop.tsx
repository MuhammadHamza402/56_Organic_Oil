import { useSearchParams } from 'react-router-dom'
import { ProductCard } from '../components/ProductCard'
import { SectionHeading } from '../components/SectionHeading'
import { categories, products } from '../data/products'

export default function Shop() {
  const [params, setParams] = useSearchParams()
  const active = params.get('category') ?? 'all'
  const sort = params.get('sort') ?? 'featured'

  let list = active === 'all' ? [...products] : products.filter((p) => p.category === active)
  if (sort === 'low') list.sort((a, b) => a.variants[0].price - b.variants[0].price)
  if (sort === 'high') list.sort((a, b) => b.variants[0].price - a.variants[0].price)
  if (sort === 'rating') list.sort((a, b) => b.rating - a.rating)
  list = [...list]

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params)
    if (value === 'all' || value === 'featured') next.delete(key)
    else next.set(key, value)
    setParams(next)
  }

  return (
    <div className="container-page py-8">
      <SectionHeading eyebrow="The collection" title="Hair Oil Collection" text="Natural oils for healthy hair and daily care." />
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Categories">
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => update('category', c.id)}
              aria-pressed={active === c.id}
              className={`rounded-full px-4 py-2 text-sm font-medium cursor-pointer ${active === c.id ? 'bg-forest-800 text-white' : 'bg-white text-forest-800 ring-1 ring-forest-100 hover:bg-forest-100'}`}
            >
              {c.label}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 text-sm text-gray-600">
          Sort by
          <select className="input !w-auto !py-2" value={sort} onChange={(e) => update('sort', e.target.value)}>
            <option value="featured">Featured</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
            <option value="rating">Top rated</option>
          </select>
        </label>
      </div>
      {list.length === 0 ? (
        <p className="py-12 text-center text-gray-500">No products in this category yet.</p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {list.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      )}
    </div>
  )
}
