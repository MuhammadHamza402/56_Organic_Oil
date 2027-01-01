import { Link } from 'react-router-dom'
import { useCart } from '../context/useCart'
import type { Product } from '../data/products'
import { formatPrice } from '../lib/format'
import { Rating } from './Rating'
import { useLanguage } from '../context/LanguageProvider'

export function ProductCard({ product, featured = false }: { product: Product; featured?: boolean }) {
  const { t } = useLanguage()
  const { add } = useCart()
  const variant = product.cardVariant ?? { size: '150 ml', price: 1499 }
  return (
    <article className={`group flex flex-col overflow-hidden rounded-[24px] border border-[#e2e7df] bg-white shadow-[0_10px_35px_rgba(18,59,43,.08)] transition hover:-translate-y-2 hover:shadow-[0_18px_45px_rgba(18,59,43,.14)] ${featured ? 'md:grid md:grid-cols-[0.9fr_1.1fr]' : ''}`}>
      <Link to={`/product/${product.slug}`} className={`relative block overflow-hidden bg-[radial-gradient(circle_at_50%_45%,#fff_0,#edf2e9_70%)] ${featured ? 'h-[260px] md:h-full md:min-h-[430px]' : 'h-[230px]'}`}>
        <img src="/56-organic-oil-pure-hair-care-1.png" alt="56 Organic Oil pure hair care" className={`h-full w-full transition-transform duration-300 group-hover:scale-105 ${featured ? 'object-contain p-4' : 'object-cover'}`} />
        {featured && (
          <span className="absolute left-4 top-4 rounded-full bg-[#c88b2b] px-3 py-1.5 text-xs font-bold uppercase tracking-[0.12em] text-white shadow-md">
            Featured
          </span>
        )}
      </Link>
      <div className={`flex flex-1 flex-col ${featured ? 'justify-center p-7 md:p-9' : 'p-[22px]'}`}>
        <Rating value={product.rating} count={product.reviews} />
        {featured && <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#c88b2b]">Premium hair oil</p>}
        <Link to={`/product/${product.slug}`} className={`mt-1 font-display font-bold text-forest-800 hover:text-forest-600 ${featured ? 'text-2xl' : 'text-xl'}`}>
          56 Organic Oil
        </Link>
        <p className={`mt-2 flex-1 text-sm leading-[1.55] text-gray-600 ${featured ? '' : 'min-h-[62px]'}`}>
          {featured ? product.short : 'Pure natural oil for healthy hair care.'}
        </p>
        {featured && (
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Product benefits">
            {product.benefits.map((benefit) => (
              <li key={benefit} className="rounded-full bg-forest-50 px-3 py-1.5 text-xs font-medium text-forest-800">✓ {benefit}</li>
            ))}
          </ul>
        )}
        <div className={`mt-4 rounded-2xl px-4 py-4 text-center ${featured ? 'bg-[linear-gradient(135deg,#f7ead0,#fff8e8)] ring-1 ring-[#efd89f]' : 'bg-forest-50'}`}>
          <span className="block text-xs font-semibold uppercase tracking-wide text-gray-500">{variant.size}</span>
          <span className={`mt-1 block font-bold text-forest-800 ${featured ? 'text-2xl' : 'text-lg'}`}>{formatPrice(variant.price)}</span>
        </div>
        <button type="button" className={`mt-4 w-full rounded-full px-4 py-3.5 font-bold text-white transition hover:-translate-y-0.5 ${featured ? 'bg-[#c88b2b] shadow-[0_10px_24px_rgba(200,139,43,.28)] hover:bg-[#b77b20]' : 'bg-forest-800 hover:bg-forest-600'}`} onClick={() => add(product.slug, variant.size)}>
          {t('add')} {variant.size} {t('toCart')}
        </button>
      </div>
    </article>
  )
}
