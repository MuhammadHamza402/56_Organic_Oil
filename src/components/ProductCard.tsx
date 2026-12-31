import { Link } from 'react-router-dom'
import { useCart } from '../context/useCart'
import type { Product } from '../data/products'
import { discountPercent, formatPrice } from '../lib/format'
import { Rating } from './Rating'
import { useLanguage } from '../context/LanguageProvider'
import { productTranslations } from '../config/translations'

export function ProductCard({ product }: { product: Product }) {
  const { language, t } = useLanguage()
  const { add } = useCart()
  const v = product.variants[0]
  const off = discountPercent(v.price, v.compareAt)
  return (
    <article className="group flex flex-col overflow-hidden rounded-[24px] border border-[#e2e7df] bg-white shadow-[0_10px_35px_rgba(18,59,43,.08)] transition hover:-translate-y-2 hover:shadow-[0_18px_45px_rgba(18,59,43,.14)]">
      <Link to={`/product/${product.slug}`} className="relative block h-[230px] overflow-hidden bg-[radial-gradient(circle_at_50%_45%,#fff_0,#edf2e9_70%)]">
        <div className="flex h-full items-center justify-center transition-transform duration-300 group-hover:scale-105">
          <div className={`relative h-[145px] w-[78px] rounded-[12px_12px_24px_24px] border-[7px] border-[#f6eddc] shadow-[0_15px_25px_rgba(18,59,43,.14)] ${product.slug === 'sweet-almond-oil' ? 'bg-[#d7a440]' : product.slug === 'cold-pressed-black-seed-hair-oil' ? 'bg-[#3b2a1a]' : product.slug === 'wellness-duo-gift-set' ? 'bg-[linear-gradient(90deg,#d7a440_0_48%,#8fb8a0_52%)]' : 'bg-[#8fb8a0]'} after:absolute after:left-2 after:right-2 after:top-[55px] after:bg-[#faf6e9] after:px-0.5 after:py-3 after:text-center after:text-[8px] after:font-bold after:text-forest-800 after:content-['HB_HAIR_OIL']`} />
        </div>
        {off > 0 && (
          <span className="absolute left-3 top-3 rounded-full bg-gold-500 px-2.5 py-1 text-xs font-bold text-white">{t('save')} {off}%</span>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-[22px]">
        <Rating value={product.rating} count={product.reviews} />
        <Link to={`/product/${product.slug}`} className="mt-1 font-display text-xl font-bold text-forest-800 hover:text-forest-600">
          {productTranslations[language][product.slug]?.name ?? product.name}
        </Link>
        <p className="mt-1 min-h-[62px] flex-1 text-sm leading-[1.55] text-gray-600">{productTranslations[language][product.slug]?.short ?? product.short}</p>
        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-xs text-gray-500">{t('from')}</span>
          <span className="text-lg font-bold text-forest-800">{formatPrice(v.price)}</span>
          {v.compareAt && <span className="text-sm text-gray-400 line-through">{formatPrice(v.compareAt)}</span>}
        </div>
        <button type="button" className="mt-3 w-full rounded-full bg-forest-800 px-4 py-3 font-bold text-white transition hover:bg-forest-600" onClick={() => add(product.slug, v.size)}>
          {t('add')} {v.size} {t('toCart')}
        </button>
      </div>
    </article>
  )
}
