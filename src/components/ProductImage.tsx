import type { Product } from '../data/products'

// Shows the real photo if product.image is set; otherwise a generated placeholder bottle.
export function ProductImage({ product, className = '' }: { product: Product; className?: string }) {
  if (product.image) {
    return <img src={product.image} alt={product.name} className={`h-full w-full object-cover ${className}`} />
  }
  return (
    <div
      className={`relative flex h-full w-full items-center justify-center bg-gradient-to-b from-forest-50 to-forest-100 ${className}`}
      role="img"
      aria-label={`${product.name} (placeholder image)`}
    >
      <svg viewBox="0 0 120 180" className="h-4/5 drop-shadow-md" aria-hidden="true">
        <rect x="44" y="6" width="32" height="18" rx="4" fill="#123b2b" />
        <path d="M48 24h24v16c0 8 20 14 20 34v84a10 10 0 0 1-10 10H38a10 10 0 0 1-10-10V74c0-20 20-26 20-34z" fill={product.color} />
        <rect x="34" y="84" width="52" height="58" rx="6" fill="#faf6ea" opacity="0.92" />
        <text x="60" y="106" textAnchor="middle" fontSize="9" fontWeight="700" fill="#123b2b" fontFamily="Georgia, serif">56 ORGANIC</text>
        <text x="60" y="120" textAnchor="middle" fontSize="7" fill="#6b6b5a">COLD PRESSED</text>
        <path d="M60 126c3 4 5 7 5 10a5 5 0 0 1-10 0c0-3 2-6 5-10z" fill="#c88b2b" />
      </svg>
      <span className="absolute bottom-2 right-2 rounded bg-white/80 px-1.5 py-0.5 text-[10px] uppercase tracking-wide text-gray-500">
        Placeholder
      </span>
    </div>
  )
}
