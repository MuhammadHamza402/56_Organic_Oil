import { useLanguage } from '../context/LanguageProvider'
import { Link } from 'react-router-dom'
import { Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { brand } from '../config/brand'

const year = new Date().getFullYear()

export function Footer() {
  const { t } = useLanguage()
  return (
    <footer className="bg-[#0d3022] text-[13px] text-forest-100">
      <div className="container-page grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-[1.2fr_.8fr_1fr_1fr]">
        <div>
          <Link to="/" aria-label="56 Organic Oil home" className="inline-flex rounded-2xl bg-[#f8f5ed] px-4 py-2">
            <img src="/56_Organic_Oil.png" alt="56 Organic Oil" className="h-[86px] w-auto object-contain" />
          </Link>
          <p className="mt-4 max-w-xs leading-6 text-forest-100/80">{brand.tagline} Natural hair oils, pressed in small batches.</p>
        </div>
        <div>
          <h3 className="mb-4 font-display text-lg font-bold text-[#f0bd61]">{t('products')}</h3>
          <ul className="space-y-3">
            <li><Link to="/#products" className="transition hover:text-[#f0bd61]">{t('products')}</Link></li>
            <li><Link to="/#why" className="transition hover:text-[#f0bd61]">{t('why')}</Link></li>
            <li><Link to="/#stories" className="transition hover:text-[#f0bd61]">{t('stories')}</Link></li>
            <li><Link to="/contact" className="transition hover:text-[#f0bd61]">{t('contact')}</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-4 font-display text-lg font-bold text-[#f0bd61]">{t('contact')}</h3>
          <ul className="space-y-3">
            <li className="flex items-center gap-3"><Phone className="h-4 w-4 text-[#f0bd61]" aria-hidden="true" /><span>{brand.phone}</span></li>
            <li className="flex items-center gap-3"><Mail className="h-4 w-4 text-[#f0bd61]" aria-hidden="true" /><span>{brand.footerEmail}</span></li>
            <li className="flex items-start gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#f0bd61]" aria-hidden="true" /><span>{brand.footerAddress}</span></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-4 font-display text-lg font-bold text-[#f0bd61]">{t('whatsapp')}</h3>
          <p className="mb-4 leading-6 text-forest-100/80">{t('contactText')}</p>
          <a href={`https://wa.me/${brand.whatsapp}`} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#25d366] px-5 py-3 font-bold text-white transition hover:-translate-y-1">
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            {t('chatWhatsApp')}
          </a>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-forest-100/60">
        <p>{t('footer').replace('2026', String(year))}</p>
      </div>
    </footer>
  )
}
