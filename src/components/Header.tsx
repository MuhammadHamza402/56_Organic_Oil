import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useLanguage } from '../context/LanguageProvider'
import { FaFacebookF, FaInstagram, FaTiktok } from 'react-icons/fa6'

const links = [
  { to: '/#home', key: 'home', label: 'Home' },
  { to: '/#products', key: 'products', label: 'Products' },
  { to: '/#why', key: 'why', label: 'Why Organic' },
  { to: '/#stories', key: 'stories', label: 'Stories' },
  { to: '/#contact', key: 'contact', label: 'Contact' },
]

export function Header() {
  const [open, setOpen] = useState(false)
  const { language, setLanguage, t } = useLanguage()
  const { hash, pathname } = useLocation()
  const activeHash = pathname === '/contact' ? '#contact' : hash || '#home'
  const linkClass = 'border-b-2 border-transparent py-1 text-sm font-medium text-gray-600 transition-colors hover:border-[#c88b2b] hover:text-[#123b2b]'

  return (
    <header className="sticky top-0 z-40 bg-white shadow-sm">
      <div className="bg-[#123b2b] px-4 py-2 text-xs tracking-[.04em] text-white">
        <div className="container-page flex flex-col items-center justify-between gap-2 sm:flex-row">
          <p className="text-center sm:text-left">{t('announcement')}</p>
          <div className="flex shrink-0 items-center gap-3">
            <span className="font-semibold">{t('deliveryPakistan')}</span>
            <span aria-label="TikTok" title="TikTok" className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-black">
              <FaTiktok className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span aria-label="Facebook" title="Facebook" className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-[#1877F2]">
              <FaFacebookF className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <span aria-label="Instagram" title="Instagram" className="flex h-5 w-5 items-center justify-center rounded-full bg-white text-[#E1306C]">
              <FaInstagram className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </div>
        </div>
      </div>
      <div className="container-page flex h-[74px] items-center justify-between gap-4">
        <Link to="/" aria-label="56 Organic Oil home" className="flex items-center">
          <img src="/56_Organic_Oil.png" alt="56 Organic Oil" className="h-[74px] w-auto object-contain" />
        </Link>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className={`${linkClass} relative after:absolute after:bottom-0 after:left-0 after:h-0.5 after:bg-[#c88b2b] after:transition-all ${activeHash === l.to.slice(1) ? 'border-[#c88b2b] text-[#123b2b] after:w-full' : 'after:w-0 hover:after:w-full'}`}>{t(l.key)}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <div className="hidden rounded-full border border-forest-100 p-1 sm:flex" aria-label="Language">
            <button type="button" onClick={() => setLanguage('en')} className={`rounded-full px-3 py-1.5 text-xs font-semibold ${language === 'en' ? 'bg-[#c88b2b] text-white' : 'text-[#123b2b]'}`}>English</button>
            <button type="button" onClick={() => setLanguage('ur')} className={`rounded-full px-3 py-1.5 text-xs font-semibold ${language === 'ur' ? 'bg-[#c88b2b] text-white' : 'text-[#123b2b]'}`}>اردو</button>
          </div>
          <button type="button" className="rounded-full p-2 text-forest-800 hover:bg-forest-100 md:hidden" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <nav className="container-page flex flex-col gap-3 border-t border-forest-100 pb-4 pt-3 md:hidden" aria-label="Mobile">
          {links.map((l) => (
            <Link key={l.to} to={l.to} className={`${linkClass} ${activeHash === l.to.slice(1) ? 'border-[#c88b2b] text-[#123b2b]' : ''}`} onClick={() => setOpen(false)}>{t(l.key)}</Link>
          ))}
          <div className="flex rounded-full border border-forest-100 p-1 sm:hidden" aria-label="Language">
            <button type="button" onClick={() => setLanguage('en')} className={`rounded-full px-4 py-2 text-sm font-semibold ${language === 'en' ? 'bg-[#c88b2b] text-white' : 'text-[#123b2b]'}`}>English</button>
            <button type="button" onClick={() => setLanguage('ur')} className={`rounded-full px-4 py-2 text-sm font-semibold ${language === 'ur' ? 'bg-[#c88b2b] text-white' : 'text-[#123b2b]'}`}>اردو</button>
          </div>
        </nav>
      )}
    </header>
  )
}
