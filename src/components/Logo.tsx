import { Link } from 'react-router-dom'
import { brand } from '../config/brand'

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2" aria-label={`${brand.name} home`}>
      <img src="/56_Organic_Oil_transparent.png" alt="" className="h-10 w-10 object-contain" aria-hidden="true" />
      <span className={`font-display text-xl font-bold leading-none ${light ? 'text-white' : 'text-forest-800'}`}>56 <span className="text-gold-500">Organic</span> Oil</span>
    </Link>
  )
}
